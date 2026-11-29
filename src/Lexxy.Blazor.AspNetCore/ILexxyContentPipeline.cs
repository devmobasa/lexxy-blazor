namespace Lexxy.Blazor.AspNetCore;

/// <summary>
/// Defines the trusted server boundary for editor, storage, and rendered HTML.
/// </summary>
public interface ILexxyContentPipeline
{
    /// <summary>
    /// Converts untrusted editor HTML into validated canonical storage HTML.
    /// </summary>
    ValueTask<string> CanonicalizeAsync(
        string editorHtml,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);

    /// <summary>
    /// Resolves canonical storage HTML into an authorized editor representation.
    /// </summary>
    ValueTask<string> HydrateAsync(
        string canonicalHtml,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);

    /// <summary>
    /// Resolves canonical storage HTML into trusted, sanitized rendering HTML.
    /// </summary>
    ValueTask<TrustedLexxyHtml> RenderAsync(
        string canonicalHtml,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);
}
