using AngleSharp.Html.Parser;
using Lexxy.Blazor.AspNetCore;
using Microsoft.Extensions.DependencyInjection;

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyContentPipelineTests
{
    [Theory]
    [InlineData("&quot; onerror=&quot;alert(1)", "\" onerror=\"alert(1)")]
    [InlineData("&lt;img src=x onerror=alert(1)&gt;", "<img src=x onerror=alert(1)>")]
    public async Task AttachmentAlternativeTextRemainsTextAcrossContentRoundTrips(
        string encodedText,
        string expectedText)
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var canonical = await pipeline.CanonicalizeAsync(
            $"<lexxy-attachment sgid=\"image_1\" content-type=\"image/png\" alt=\"{encodedText}\"></lexxy-attachment>",
            Context,
            TestContext.Current.CancellationToken);
        var hydrated = await pipeline.HydrateAsync(canonical, Context, TestContext.Current.CancellationToken);
        var rendered = await pipeline.RenderAsync(canonical, Context, TestContext.Current.CancellationToken);

        foreach (var html in new[] { canonical, hydrated, rendered.Value })
        {
            var document = new HtmlParser().ParseDocument(html);
            var attachment = Assert.Single(document.Body!.Children);
            Assert.Equal("lexxy-attachment", attachment.LocalName);
            Assert.Equal(expectedText, attachment.GetAttribute("alt"));
            Assert.Null(attachment.GetAttribute("onerror"));
            Assert.Empty(attachment.Children);
        }
    }

    [Theory]
    [InlineData("<p>line<br><br data-lexical-managed-linebreak=\"true\"></p>", "<p>line<br><br></p>")]
    [InlineData("<p>line<br><br><br data-lexical-managed-linebreak=\"true\"></p>", "<p>line<br><br><br></p>")]
    [InlineData("<blockquote><p>line<br><br data-lexical-managed-linebreak=\"true\"></p></blockquote>", "<blockquote><p>line<br><br></p></blockquote>")]
    [InlineData("<p><br></p>", "")]
    public async Task TrailingLineBreaksSurviveStorageHydrationAndRendering(string editorHtml, string expected)
    {
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var canonical = await pipeline.CanonicalizeAsync(editorHtml, Context, TestContext.Current.CancellationToken);
        var hydrated = await pipeline.HydrateAsync(canonical, Context, TestContext.Current.CancellationToken);
        var rendered = await pipeline.RenderAsync(canonical, Context, TestContext.Current.CancellationToken);
        var recanonicalized = await pipeline.CanonicalizeAsync(hydrated, Context, TestContext.Current.CancellationToken);

        Assert.Equal(expected, canonical);
        Assert.Equal(expected, hydrated);
        Assert.Equal(expected, rendered.Value);
        Assert.Equal(expected, recanonicalized);
    }

    [Theory]
    [InlineData("/_lexxy/attachments/image_1")]
    [InlineData("https://files.example.test/image_1?token=temporary")]
    public async Task HydrationKeepsAuthorizedAttachmentUrlOutOfCanonicalStorage(string url)
    {
        var resolver = new RecordingResolver(
            $"<lexxy-attachment sgid=\"image_1\" content-type=\"image/png\" url=\"{url}\" previewable=\"true\"></lexxy-attachment>");
        using var provider = CreateProvider(resolver, authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var hydrated = await pipeline.HydrateAsync("<p>stored</p>", Context, TestContext.Current.CancellationToken);
        var document = new HtmlParser().ParseDocument(hydrated);
        Assert.Equal(url, document.QuerySelector("lexxy-attachment")?.GetAttribute("url"));

        var canonical = await pipeline.CanonicalizeAsync(hydrated, Context, TestContext.Current.CancellationToken);
        Assert.Equal(
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"image\" data-reference=\"image_1\"></lexxy-attachment>",
            canonical);
    }

    [Theory]
    [InlineData("javascript:alert(1)")]
    [InlineData("java&#x09;script:alert(1)")]
    [InlineData("&#106;avascript:alert(1)")]
    [InlineData("data:text/html,attack")]
    [InlineData("file:///etc/passwd")]
    [InlineData("mailto:person@example.test")]
    public async Task HydrationRejectsUnsafeAttachmentUrls(string url)
    {
        using var provider = CreateProvider(new RecordingResolver(
            $"<lexxy-attachment sgid=\"image_1\" url=\"{url}\"></lexxy-attachment>"));
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var hydrated = await pipeline.HydrateAsync("<p>stored</p>", Context, TestContext.Current.CancellationToken);

        Assert.Null(new HtmlParser().ParseDocument(hydrated).QuerySelector("lexxy-attachment")?.GetAttribute("url"));
        Assert.Contains("sgid=\"image_1\"", hydrated, StringComparison.Ordinal);
    }

    [Fact]
    public async Task CodeLanguageSurvivesStorageHydrationAndRendering()
    {
        const string html = "<pre data-language=\"javascript\" data-highlight-language=\"javascript\"><code>const x = 1;</code></pre>";
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var canonical = await pipeline.CanonicalizeAsync(html, Context, TestContext.Current.CancellationToken);
        var hydrated = await pipeline.HydrateAsync(canonical, Context, TestContext.Current.CancellationToken);
        var rendered = await pipeline.RenderAsync(canonical, Context, TestContext.Current.CancellationToken);

        Assert.Equal(html, canonical);
        Assert.Equal(canonical, hydrated);
        Assert.Equal(canonical, rendered.Value);
    }

    [Theory]
    [InlineData("p", "javascript")]
    [InlineData("pre", "javascript:alert(1)")]
    [InlineData("code", "bad language")]
    public async Task CodeMetadataIsLimitedToLanguageIdentifiersOnCodeElements(string tag, string language)
    {
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var canonical = await pipeline.CanonicalizeAsync(
            $"<{tag} data-language=\"{language}\" data-highlight-language=\"{language}\">text</{tag}>",
            Context,
            TestContext.Current.CancellationToken);

        Assert.Equal($"<{tag}>text</{tag}>", canonical);
    }
}
