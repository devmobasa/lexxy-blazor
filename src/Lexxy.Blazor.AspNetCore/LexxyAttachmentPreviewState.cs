namespace Lexxy.Blazor.AspNetCore;

/// <summary>Describes the current availability of an authorized attachment preview.</summary>
public enum LexxyAttachmentPreviewState
{
    /// <summary>The host is still generating the preview.</summary>
    Pending,

    /// <summary>The preview is ready to be read.</summary>
    Ready,

    /// <summary>The attachment does not support a preview.</summary>
    Unavailable,

    /// <summary>Preview generation terminated without producing a preview.</summary>
    Failed,
}
