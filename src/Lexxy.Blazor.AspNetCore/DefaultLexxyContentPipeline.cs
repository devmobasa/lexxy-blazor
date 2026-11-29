using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using AngleSharp.Dom;
using AngleSharp.Html.Parser;
using Ganss.Xss;
using Microsoft.Extensions.Options;

namespace Lexxy.Blazor.AspNetCore;

internal sealed class DefaultLexxyContentPipeline(
    ILexxyReferenceAuthorizer referenceAuthorizer,
    ILexxyReferenceResolver referenceResolver,
    IOptions<LexxyServerOptions> options) : ILexxyContentPipeline
{
    private static readonly Regex EntityKindPattern = new(
        "^[a-z0-9][a-z0-9_-]{0,63}$",
        RegexOptions.CultureInvariant | RegexOptions.NonBacktracking);

    private static readonly Regex CodeLanguagePattern = new(
        "^[a-zA-Z0-9][a-zA-Z0-9_+#.-]{0,63}$",
        RegexOptions.CultureInvariant | RegexOptions.NonBacktracking);

    private static readonly string[] AllowedTags =
    [
        "a", "action-text-attachment", "b", "blockquote", "br", "code", "div", "em",
        "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img",
        "lexxy-attachment", "li", "mark", "ol", "p", "pre", "s", "source", "span", "strike", "strong",
        "table", "tbody", "td", "tfoot", "th", "thead", "tr", "u", "ul", "video", "sub", "sup",
    ];

    private static readonly string[] AllowedAttributes =
    [
        "alt", "caption", "class", "colspan", "content", "content-type", "controls",
        "data-kind", "data-language", "data-highlight-language", "data-lexxy-version", "data-reference",
        "filename", "filesize", "height", "href", "poster", "presentation", "previewable",
        "pending-preview", "preview-status-url", "rel", "rowspan", "sgid", "src", "style", "target",
        "title", "type", "width",
    ];

    private static readonly string[] AllowedCssProperties =
    [
        "background-color", "color", "font-style", "font-weight", "text-align", "text-decoration",
        "font-size", "font-family", "line-height", "padding-inline-start",
    ];

    public async ValueTask<string> CanonicalizeAsync(
        string editorHtml,
        LexxyContentContext context,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(editorHtml);
        ArgumentNullException.ThrowIfNull(context);
        cancellationToken.ThrowIfCancellationRequested();
        var sanitized = Sanitize(editorHtml);
        var canonical = await CanonicalizeReferencesAsync(sanitized, context, cancellationToken);
        return Sanitize(canonical);
    }

    public async ValueTask<string> HydrateAsync(
        string canonicalHtml,
        LexxyContentContext context,
        CancellationToken cancellationToken = default)
    {
        ValidateInput(canonicalHtml, context, cancellationToken);
        EnsureWithinMaximumSize(canonicalHtml);
        var hydrated = await referenceResolver.HydrateAsync(
            canonicalHtml,
            LexxyHydrationTarget.Editor,
            context,
            cancellationToken);
        return Sanitize(hydrated, forEditor: true);
    }

    public async ValueTask<TrustedLexxyHtml> RenderAsync(
        string canonicalHtml,
        LexxyContentContext context,
        CancellationToken cancellationToken = default)
    {
        ValidateInput(canonicalHtml, context, cancellationToken);
        EnsureWithinMaximumSize(canonicalHtml);
        var hydrated = await referenceResolver.HydrateAsync(
            canonicalHtml,
            LexxyHydrationTarget.Rendering,
            context,
            cancellationToken);
        return new TrustedLexxyHtml(Sanitize(hydrated));
    }

    private string Sanitize(string html, bool forEditor = false)
    {
        EnsureWithinMaximumSize(html);
        var sanitizer = new HtmlSanitizer();
        sanitizer.AllowedTags.Clear();
        sanitizer.AllowedTags.UnionWith(AllowedTags);
        sanitizer.AllowedAttributes.Clear();
        sanitizer.AllowedAttributes.UnionWith(AllowedAttributes);
        if (forEditor)
        {
            // Lexxy imports attachment sources from `url`, not `src`. Only
            // hydrated editor output may carry this transient, URI-checked value.
            sanitizer.AllowedAttributes.Add("url");
            sanitizer.UriAttributes.Add("url");
        }
        sanitizer.AllowedSchemes.Clear();
        sanitizer.AllowedSchemes.UnionWith(["http", "https", "mailto"]);
        sanitizer.AllowedCssProperties.Clear();
        sanitizer.AllowedCssProperties.UnionWith(AllowedCssProperties);
        sanitizer.PostProcessNode += static (_, args) =>
        {
            if (args.Node is not IElement element)
            {
                return;
            }

            DocumentFormattingStyles.Normalize(element);

            foreach (var attribute in new[] { "data-language", "data-highlight-language" })
            {
                if (element.GetAttribute(attribute) is { } language
                    && (element.LocalName is not ("pre" or "code") || !CodeLanguagePattern.IsMatch(language)))
                {
                    element.RemoveAttribute(attribute);
                }
            }

            if (element.GetAttribute("url") is { } url
                && (element.LocalName is not ("lexxy-attachment" or "action-text-attachment")
                    || !Uri.TryCreate(url, UriKind.RelativeOrAbsolute, out var uri)
                    || (uri.IsAbsoluteUri && uri.Scheme is not ("http" or "https"))))
            {
                element.RemoveAttribute("url");
            }
        };

        var sanitized = LexxyHtml.NormalizeBlank(sanitizer.Sanitize(html));
        EnsureWithinMaximumSize(sanitized);
        return sanitized;
    }

    private async ValueTask<string> CanonicalizeReferencesAsync(
        string html,
        LexxyContentContext context,
        CancellationToken cancellationToken)
    {
        var parser = new HtmlParser();
        var document = await parser.ParseDocumentAsync(html, cancellationToken);
        var attachments = document.QuerySelectorAll("lexxy-attachment, action-text-attachment").ToArray();
        foreach (var attachment in attachments)
        {
            var reference = attachment.GetAttribute("data-reference")
                ?? attachment.GetAttribute("sgid")
                ?? attachment.GetAttribute("data-sgid");
            if (string.IsNullOrWhiteSpace(reference))
            {
                attachment.Remove();
                continue;
            }

            if (reference.Length > 2048)
            {
                throw new InvalidOperationException("A structured reference exceeds the supported length.");
            }

            var version = attachment.GetAttribute("data-lexxy-version");
            if (version is not null
                && !string.Equals(
                    version,
                    LexxyContentSchema.CurrentVersion.ToString(CultureInfo.InvariantCulture),
                    StringComparison.Ordinal))
            {
                throw new InvalidOperationException($"Structured reference schema version '{version}' is not supported.");
            }

            var kind = attachment.GetAttribute("data-kind")
                ?? GetReferenceKind(attachment.GetAttribute("content-type"));
            if (!EntityKindPattern.IsMatch(kind))
            {
                throw new InvalidOperationException("A structured reference contains an invalid entity kind.");
            }
            if (!await referenceAuthorizer.IsAuthorizedAsync(
                reference,
                kind,
                context,
                cancellationToken))
            {
                throw new UnauthorizedAccessException(
                    "The current content context cannot persist one or more structured references.");
            }

            var canonical = document.CreateElement("lexxy-attachment");
            canonical.SetAttribute(
                "data-lexxy-version",
                LexxyContentSchema.CurrentVersion.ToString(CultureInfo.InvariantCulture));
            canonical.SetAttribute("data-kind", kind);
            canonical.SetAttribute("data-reference", reference);

            // User-authored descriptions cannot be re-resolved from the
            // reference; unlike URLs and previews, they belong in storage.
            var caption = attachment.GetAttribute("caption");
            if (!string.IsNullOrWhiteSpace(caption))
            {
                canonical.SetAttribute("caption", caption);
            }

            var altText = attachment.GetAttribute("alt");
            if (!string.IsNullOrWhiteSpace(altText))
            {
                canonical.SetAttribute("alt", altText);
            }

            attachment.Parent?.ReplaceChild(canonical, attachment);
        }

        return document.Body?.InnerHtml ?? string.Empty;
    }

    private static string GetReferenceKind(string? contentType)
    {
        const string lexxyNamespace = "application/vnd.lexxy.";
        if (contentType?.StartsWith(lexxyNamespace, StringComparison.OrdinalIgnoreCase) == true)
        {
            return contentType[lexxyNamespace.Length..].ToLowerInvariant();
        }

        if (contentType?.Contains("mention", StringComparison.OrdinalIgnoreCase) == true)
        {
            return "mention";
        }

        if (contentType?.StartsWith("image/", StringComparison.OrdinalIgnoreCase) == true)
        {
            return "image";
        }

        if (contentType?.StartsWith("video/", StringComparison.OrdinalIgnoreCase) == true)
        {
            return "video";
        }

        return "file";
    }

    private static void ValidateInput(
        string html,
        LexxyContentContext context,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(html);
        ArgumentNullException.ThrowIfNull(context);
        cancellationToken.ThrowIfCancellationRequested();
    }

    private void EnsureWithinMaximumSize(string html)
    {
        var byteCount = Encoding.UTF8.GetByteCount(html);
        if (byteCount > options.Value.MaxDocumentBytes)
        {
            throw new InvalidOperationException(
                $"The Lexxy document is {byteCount} UTF-8 bytes; the configured maximum is {options.Value.MaxDocumentBytes} bytes.");
        }
    }
}
