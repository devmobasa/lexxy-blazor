namespace Lexxy.Blazor.AspNetCore;

/// <summary>Describes an attachment accepted by host storage.</summary>
public sealed record LexxyStoredAttachment(
    string Reference,
    string FileName,
    string ContentType,
    long ByteLength,
    bool Previewable = false)
{
    /// <summary>
    /// Gets transient preview state returned to the current editor. This value is not canonical content.
    /// </summary>
    public LexxyAttachmentPreview? Preview { get; init; }
}
