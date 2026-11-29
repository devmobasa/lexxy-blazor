namespace Lexxy.Blazor;

/// <summary>Identifies a toolbar control supplied by the pinned Lexxy baseline.</summary>
public enum LexxyToolbarCommand
{
    /// <summary>Image and video upload.</summary>
    Image,
    /// <summary>File upload.</summary>
    File,
    /// <summary>Bold formatting.</summary>
    Bold,
    /// <summary>Italic formatting.</summary>
    Italic,
    /// <summary>Strikethrough formatting.</summary>
    Strikethrough,
    /// <summary>Underline formatting.</summary>
    Underline,
    /// <summary>Paragraph and heading formats.</summary>
    Format,
    /// <summary>Text and background highlighting.</summary>
    Highlight,
    /// <summary>Link editing.</summary>
    Link,
    /// <summary>Quote block insertion.</summary>
    Quote,
    /// <summary>Code block insertion.</summary>
    Code,
    /// <summary>Unordered-list insertion.</summary>
    UnorderedList,
    /// <summary>Ordered-list insertion.</summary>
    OrderedList,
    /// <summary>Table insertion.</summary>
    Table,
    /// <summary>Horizontal-divider insertion.</summary>
    Divider,
    /// <summary>Undo.</summary>
    Undo,
    /// <summary>Redo.</summary>
    Redo,
    /// <summary>Paragraph alignment.</summary>
    Alignment,
    /// <summary>Indent a paragraph or nest a list item.</summary>
    Indent,
    /// <summary>Outdent a paragraph or list item.</summary>
    Outdent,
    /// <summary>Small, normal, large, and huge text sizes.</summary>
    FontSize,
    /// <summary>Sans serif, serif, and monospace font families.</summary>
    FontFamily,
    /// <summary>Paragraph line spacing.</summary>
    LineHeight,
    /// <summary>Subscript text.</summary>
    Subscript,
    /// <summary>Superscript text.</summary>
    Superscript,
}
