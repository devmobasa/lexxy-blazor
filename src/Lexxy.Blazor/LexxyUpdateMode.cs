namespace Lexxy.Blazor;

/// <summary>
/// Controls when browser edits are copied back to <see cref="LexxyEditor.Value"/>.
/// </summary>
public enum LexxyUpdateMode
{
    /// <summary>
    /// Commit the current HTML when focus leaves the editor and its toolbar.
    /// </summary>
    OnBlur,

    /// <summary>
    /// Commit after a trailing debounce while the user is editing.
    /// </summary>
    Debounced,

    /// <summary>
    /// Keep edits in the browser until <see cref="LexxyEditor.FlushAsync"/> or
    /// <see cref="LexxyEditor.CommitAsync"/> is called.
    /// </summary>
    Explicit,
}
