namespace Lexxy.Blazor;

/// <summary>Defines the ordered groups shown by Lexxy's default toolbar.</summary>
public sealed record LexxyToolbarConfiguration(IReadOnlyList<LexxyToolbarGroup> Groups);
