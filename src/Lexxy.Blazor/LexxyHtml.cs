using System.Net;
using System.Text.RegularExpressions;

namespace Lexxy.Blazor;

/// <summary>
/// Provides conservative helpers for editor HTML fragments.
/// </summary>
public static partial class LexxyHtml
{
    /// <summary>
    /// Returns <see langword="true"/> when an HTML fragment contains no text or
    /// semantic non-text content.
    /// </summary>
    public static bool IsBlank(string? html)
    {
        if (string.IsNullOrWhiteSpace(html))
        {
            return true;
        }

        var withoutComments = HtmlCommentExpression().Replace(html, string.Empty);
        if (SemanticElementExpression().IsMatch(withoutComments))
        {
            return false;
        }

        var text = HtmlTagExpression().Replace(withoutComments, string.Empty);
        text = WebUtility.HtmlDecode(text);

        return text.All(IsIgnorableBlankCharacter);
    }

    /// <summary>
    /// Converts blank HTML to the library's canonical empty representation.
    /// Nonblank HTML is returned unchanged.
    /// </summary>
    public static string NormalizeBlank(string? html) => IsBlank(html) ? string.Empty : html!;

    private static bool IsIgnorableBlankCharacter(char value) =>
        char.IsWhiteSpace(value) || value is '\u200B' or '\u200C' or '\u200D' or '\u2060' or '\uFEFF';

    [GeneratedRegex(@"<(?:img|video|audio|iframe|object|embed|svg|canvas|table|hr|lexxy-attachment|action-text-attachment)\b", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex SemanticElementExpression();

    [GeneratedRegex(@"<!--[\s\S]*?-->", RegexOptions.CultureInvariant)]
    private static partial Regex HtmlCommentExpression();

    [GeneratedRegex(@"<(?:[^>""']|""[^""]*""|'[^']*')+>", RegexOptions.CultureInvariant)]
    private static partial Regex HtmlTagExpression();
}
