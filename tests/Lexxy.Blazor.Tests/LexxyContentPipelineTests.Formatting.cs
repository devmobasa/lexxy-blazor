using AngleSharp.Html.Parser;
using Lexxy.Blazor.AspNetCore;
using Microsoft.Extensions.DependencyInjection;

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyContentPipelineTests
{
    [Fact]
    public async Task DocumentFormattingSurvivesCanonicalizationHydrationAndRendering()
    {
        const string html = "<p style=\"text-align: center; line-height: 1.5; padding-inline-start: 6em;\">" +
            "<span style=\"font-size: 1.5em; font-family: serif;\">Area <sup>2</sup>, H<sub>2</sub>O</span></p>";
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var ct = TestContext.Current.CancellationToken;
        var canonical = await pipeline.CanonicalizeAsync(html, Context, ct);
        var hydrated = await pipeline.HydrateAsync(canonical, Context, ct);
        var rendered = await pipeline.RenderAsync(canonical, Context, ct);

        Assert.Equal(canonical, hydrated);
        Assert.Equal(canonical, rendered.Value);
        Assert.Equal(canonical, await pipeline.CanonicalizeAsync(hydrated, Context, ct));
        var document = new HtmlParser().ParseDocument(canonical);
        Assert.Equal("2", document.QuerySelector("sup")?.TextContent);
        Assert.Equal("2", document.QuerySelector("sub")?.TextContent);
        Assert.Contains("text-align: center", document.QuerySelector("p")!.GetAttribute("style"), StringComparison.Ordinal);
        Assert.Contains("line-height: 1.5", document.QuerySelector("p")!.GetAttribute("style"), StringComparison.Ordinal);
        Assert.Contains("padding-inline-start: 6em", document.QuerySelector("p")!.GetAttribute("style"), StringComparison.Ordinal);
        Assert.Contains("font-size: 1.5em", document.QuerySelector("span")!.GetAttribute("style"), StringComparison.Ordinal);
        Assert.Contains("font-family: serif", document.QuerySelector("span")!.GetAttribute("style"), StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("font-size", "999999px")]
    [InlineData("font-size", "calc(100vw * 100)")]
    [InlineData("font-family", "url(https://example.test/font)")]
    [InlineData("font-family", "SecretFont")]
    [InlineData("line-height", "-1")]
    [InlineData("line-height", "999")]
    [InlineData("padding-inline-start", "300em")]
    [InlineData("padding-inline-start", "-3em")]
    public async Task FormattingDoesNotExpandTheCssBoundaryToArbitraryValues(string property, string value)
    {
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var canonical = await pipeline.CanonicalizeAsync($"<p style=\"{property}: {value};\">Kept</p>", Context, TestContext.Current.CancellationToken);
        Assert.Equal("<p>Kept</p>", canonical);
    }

    [Theory]
    [InlineData("line-height", "1.0", "1")]
    [InlineData("line-height", "2.0", "2")]
    [InlineData("font-size", ".75em", "0.75em")]
    [InlineData("padding-inline-start", "24em", "24em")]
    public void FormattingValuesHaveOnePortableRepresentation(string property, string value, string expected)
    {
        Assert.Equal(expected, LexxyFormatting.NormalizeStyle(property, value));
    }
}
