namespace Lexxy.Blazor.AspNetCore;

/// <summary>
/// Configures server-side Lexxy content and endpoint safeguards.
/// </summary>
public sealed class LexxyServerOptions
{
    /// <summary>
    /// The default maximum UTF-8 byte length accepted for a canonical document.
    /// </summary>
    public const int DefaultMaxDocumentBytes = 1024 * 1024;

    /// <summary>The default maximum attachment size (25 MiB).</summary>
    public const long DefaultMaxAttachmentBytes = 25L * 1024 * 1024;

    /// <summary>
    /// Gets or sets the maximum UTF-8 byte length accepted for a document.
    /// </summary>
    public int MaxDocumentBytes { get; set; } = DefaultMaxDocumentBytes;

    /// <summary>Gets or sets the largest accepted attachment body.</summary>
    public long MaxAttachmentBytes { get; set; } = DefaultMaxAttachmentBytes;

    /// <summary>Gets the MIME types accepted before the host storage adapter performs content inspection.</summary>
    public ISet<string> AllowedAttachmentContentTypes { get; } = new HashSet<string>(
        [
            "application/pdf",
            "image/gif",
            "image/jpeg",
            "image/png",
            "image/webp",
            "text/plain",
            "video/mp4",
        ],
        StringComparer.OrdinalIgnoreCase);

    /// <summary>Gets the filename extensions accepted before host content inspection.</summary>
    public ISet<string> AllowedAttachmentExtensions { get; } = new HashSet<string>(
        [".gif", ".jpeg", ".jpg", ".mp4", ".pdf", ".png", ".txt", ".webp"],
        StringComparer.OrdinalIgnoreCase);

    /// <summary>
    /// Gets or sets the route prefix reserved for Lexxy HTTP endpoints.
    /// </summary>
    public string RoutePrefix { get; set; } = "/_lexxy";

    /// <summary>
    /// Gets or sets whether endpoint implementations require an authenticated
    /// principal unless a host explicitly replaces the policy.
    /// </summary>
    public bool RequireAuthenticatedUser { get; set; } = true;
}
