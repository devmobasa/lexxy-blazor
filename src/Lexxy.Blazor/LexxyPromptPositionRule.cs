namespace Lexxy.Blazor;

/// <summary>Controls where a prompt trigger may open.</summary>
public enum LexxyPromptPositionRule
{
    /// <summary>Open at the start of a line or after whitespace.</summary>
    Default,

    /// <summary>Open anywhere editable text is allowed.</summary>
    Anywhere,
}
