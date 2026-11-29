namespace Lexxy.Blazor.Tests;

public sealed class LexxyHtmlTests
{
    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   \r\n\t")]
    [InlineData("<p></p>")]
    [InlineData("<p><br></p>")]
    [InlineData("<p>&nbsp;</p>")]
    [InlineData("<p><strong><em><br></em></strong></p>")]
    [InlineData("<!-- <img src=\"ignored.png\"> -->")]
    [InlineData("<p title=\"1 > 0\"></p>")]
    public void BlankEditorMarkupIsRecognizedAndNormalized(string? html)
    {
        Assert.True(LexxyHtml.IsBlank(html));
        Assert.Equal(string.Empty, LexxyHtml.NormalizeBlank(html));
    }

    [Theory]
    [InlineData("<p>Hello</p>")]
    [InlineData("<p><strong>Hello</strong></p>")]
    [InlineData("<img src=\"/preview/image.png\" alt=\"\">")]
    [InlineData("<lexxy-attachment data-reference=\"opaque-reference\"></lexxy-attachment>")]
    public void MeaningfulMarkupIsPreserved(string html)
    {
        Assert.False(LexxyHtml.IsBlank(html));
        Assert.Equal(html, LexxyHtml.NormalizeBlank(html));
    }
}
