using AngleSharp.Css.Parser;
using AngleSharp.Dom;

namespace Lexxy.Blazor.AspNetCore;

internal static class DocumentFormattingStyles
{
    private static readonly HashSet<string> Properties = new(StringComparer.OrdinalIgnoreCase)
    {
        "font-size", "font-family", "line-height", "padding-inline-start",
    };

    public static void Normalize(IElement element)
    {
        if (!element.HasAttribute("style"))
        {
            return;
        }

        var styles = new CssParser().ParseDeclaration(element.GetAttribute("style")!);
        if (styles is null)
        {
            element.RemoveAttribute("style");
            return;
        }

        if (!styles.Any(property => Properties.Contains(property.Name)))
        {
            return;
        }

        foreach (var property in styles.Where(property => Properties.Contains(property.Name)).ToArray())
        {
            var value = property.IsImportant ? null : LexxyFormatting.NormalizeStyle(property.Name, property.Value);
            if (value is null)
            {
                styles.RemoveProperty(property.Name);
            }
            else
            {
                styles.SetProperty(property.Name, value);
            }
        }

        if (styles.Length == 0)
        {
            element.RemoveAttribute("style");
        }
        else
        {
            element.SetAttribute("style", styles.CssText);
        }
    }
}
