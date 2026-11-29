namespace Lexxy.Blazor.AspNetCore;

/// <summary>Resolves authorized, transient previews for stored attachments.</summary>
public interface ILexxyAttachmentPreviewStore
{
    /// <summary>Returns current preview state, or null when the attachment is missing or unauthorized.</summary>
    ValueTask<LexxyAttachmentPreview?> GetPreviewAsync(
        string reference,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);

    /// <summary>Opens a ready preview, or returns null when it is missing or unauthorized.</summary>
    ValueTask<LexxyAttachmentContent?> OpenPreviewAsync(
        string reference,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);
}
