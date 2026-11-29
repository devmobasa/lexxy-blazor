namespace Lexxy.Blazor;

/// <summary>
/// Describes HTML committed from the browser editor to .NET.
/// </summary>
/// <param name="value">The normalized HTML fragment. Blank documents are represented by an empty string.</param>
/// <param name="revision">The browser edit revision included in the commit.</param>
/// <param name="isBlank">Whether the committed document has no semantic content.</param>
public sealed class LexxyCommitEventArgs(string value, long revision, bool isBlank) : EventArgs
{
    /// <summary>The normalized HTML fragment. Blank documents are represented by an empty string.</summary>
    public string Value { get; } = value;

    /// <summary>The browser edit revision included in the commit.</summary>
    public long Revision { get; } = revision;

    /// <summary>Whether the committed document has no semantic content.</summary>
    public bool IsBlank { get; } = isBlank;
}
