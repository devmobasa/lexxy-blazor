namespace Lexxy.Blazor.AspNetCore;

/// <summary>Describes transient preview availability for a stored attachment.</summary>
/// <param name="State">The current preview state.</param>
/// <param name="Width">The preview width, when known.</param>
/// <param name="Height">The preview height, when known.</param>
public sealed record LexxyAttachmentPreview(
    LexxyAttachmentPreviewState State,
    int? Width = null,
    int? Height = null)
{
    /// <summary>Gets the preview MIME type when the preview is ready.</summary>
    public string? ContentType { get; init; }
}
