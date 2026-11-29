namespace Lexxy.Blazor;

/// <summary>Describes one text insertion offered by a Lexxy prompt.</summary>
/// <param name="Key">Stable item identity within the prompt.</param>
/// <param name="Label">Visible and accessible menu label.</param>
/// <param name="InsertionText">Editable text inserted after selection.</param>
public sealed record LexxyPromptItem(string Key, string Label, string InsertionText)
{
    /// <summary>Gets optional text used for local filtering. The label is used when omitted.</summary>
    public string? SearchText { get; init; }

    /// <summary>Gets ordered structured insertions used by structured prompts. Duplicates are preserved.</summary>
    public IReadOnlyList<LexxyStructuredInsertion> StructuredInsertions { get; init; } = [];
}
