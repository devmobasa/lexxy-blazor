namespace Lexxy.Blazor;

/// <summary>Defines one ordered toolbar group.</summary>
public sealed record LexxyToolbarGroup(IReadOnlyList<LexxyToolbarItem> Items);
