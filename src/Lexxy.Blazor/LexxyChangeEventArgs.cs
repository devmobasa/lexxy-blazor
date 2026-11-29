namespace Lexxy.Blazor;

/// <summary>
/// Describes a lightweight browser-side editor state notification.
/// </summary>
/// <param name="revision">The monotonically increasing browser edit revision.</param>
/// <param name="isDirty">Whether the browser value differs from the last committed value.</param>
/// <param name="isBlank">Whether the document has no semantic content.</param>
/// <param name="canUndo">Whether the editor has an undo operation available.</param>
/// <param name="canRedo">Whether the editor has a redo operation available.</param>
public sealed class LexxyChangeEventArgs(
    long revision,
    bool isDirty,
    bool isBlank,
    bool canUndo,
    bool canRedo) : EventArgs
{
    /// <summary>The monotonically increasing browser edit revision.</summary>
    public long Revision { get; } = revision;

    /// <summary>Whether the browser value differs from the last committed value.</summary>
    public bool IsDirty { get; } = isDirty;

    /// <summary>Whether the document has no semantic content.</summary>
    public bool IsBlank { get; } = isBlank;

    /// <summary>Whether the editor has an undo operation available.</summary>
    public bool CanUndo { get; } = canUndo;

    /// <summary>Whether the editor has a redo operation available.</summary>
    public bool CanRedo { get; } = canRedo;
}
