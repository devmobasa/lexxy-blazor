namespace Lexxy.Blazor;

/// <summary>Defines a host-neutral Lexxy prompt.</summary>
/// <param name="Key">Stable prompt identity.</param>
/// <param name="Trigger">Text that opens the prompt.</param>
public sealed record LexxyPromptDefinition(string Key, string Trigger)
{
    /// <summary>Gets the insertion shape shared by every item in this prompt.</summary>
    public LexxyPromptInsertionMode InsertionMode { get; init; }

    /// <summary>Gets the source behavior.</summary>
    public LexxyPromptSourceMode SourceMode { get; init; }

    /// <summary>Gets inline items. Required for <see cref="LexxyPromptSourceMode.Inline"/>.</summary>
    public IReadOnlyList<LexxyPromptItem> Items { get; init; } = [];

    /// <summary>
    /// Gets the host-defined entity kinds a provider-backed structured prompt may return.
    /// </summary>
    public IReadOnlyList<string> StructuredKinds { get; init; } = [];

    /// <summary>Gets whether spaces are allowed in search text.</summary>
    public bool SupportsSpacesInSearch { get; init; }

    /// <summary>Gets where the trigger is allowed to open.</summary>
    public LexxyPromptPositionRule PositionRule { get; init; }

    /// <summary>Gets the message displayed when no item matches.</summary>
    public string EmptyText { get; init; } = "Nothing found";

    /// <summary>Gets the minimum remote query length.</summary>
    public int MinimumQueryLength { get; init; }

    /// <summary>Gets the maximum number of items rendered.</summary>
    public int MaximumResults { get; init; } = 50;
}
