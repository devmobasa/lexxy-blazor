namespace Lexxy.Blazor.AspNetCore;

/// <summary>Stores, resolves, and deletes host-owned Lexxy attachments.</summary>
public interface ILexxyAttachmentStore
{
    /// <summary>
    /// Inspects and consumes an untrusted upload stream, then returns its stable opaque reference.
    /// </summary>
    ValueTask<LexxyStoredAttachment> StoreAsync(
        LexxyAttachmentUpload upload,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);

    /// <summary>Opens an authorized attachment, or returns null when it is missing or unavailable.</summary>
    ValueTask<LexxyAttachmentContent?> OpenReadAsync(
        string reference,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);

    /// <summary>Deletes an authorized attachment.</summary>
    ValueTask DeleteAsync(
        string reference,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);
}
