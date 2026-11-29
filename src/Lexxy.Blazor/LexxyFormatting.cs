using System.Globalization;

namespace Lexxy.Blazor;

/// <summary>Portable CSS values supported by the document-formatting controls and HTML importer.</summary>
public static class LexxyFormatting
{
    /// <summary>Returns a canonical supported CSS value, or null for unsupported properties or values.</summary>
    public static string? NormalizeStyle(string property, string? value)
    {
        var text = value?.Trim().ToLowerInvariant();
        return property.ToLowerInvariant() switch
        {
            "font-size" when text is "0.75em" or ".75em" => "0.75em",
            "font-size" when text is "1em" or "1.5em" or "2.5em" => text,
            "font-family" when text is "sans-serif" or "serif" or "monospace" => text,
            "text-align" when text is "left" or "center" or "right" or "justify" or "start" or "end" => text,
            "line-height" => NormalizeLineHeight(text),
            "padding-inline-start" => NormalizeIndent(text),
            _ => null,
        };
    }

    private static string? NormalizeLineHeight(string? text)
    {
        if (!decimal.TryParse(text, NumberStyles.AllowDecimalPoint, CultureInfo.InvariantCulture, out var value)
            || value is not (0.25m or 0.35m or 0.5m or 0.75m or 1m or 1.15m or 1.5m or 2m or 2.5m or 3m))
        {
            return null;
        }

        return value.ToString("0.##", CultureInfo.InvariantCulture);
    }

    private static string? NormalizeIndent(string? text)
    {
        if (text is null || !text.EndsWith("em", StringComparison.Ordinal)
            || !int.TryParse(text.AsSpan(0, text.Length - 2), NumberStyles.None, CultureInfo.InvariantCulture, out var value)
            || value is < 0 or > 24 || value % 3 != 0)
        {
            return null;
        }

        return value.ToString(CultureInfo.InvariantCulture) + "em";
    }
}
