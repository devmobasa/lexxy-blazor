namespace Lexxy.Blazor;

/// <summary>Controls whether prompt choices insert editable text or structured references.</summary>
public enum LexxyPromptInsertionMode
{
    /// <summary>Inserts the item's editable text.</summary>
    Text,

    /// <summary>Inserts one or more host-owned structured references.</summary>
    Structured,
}
