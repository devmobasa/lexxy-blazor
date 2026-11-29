namespace Lexxy.Blazor;

/// <summary>Places one supported Lexxy control in a typed toolbar.</summary>
public sealed record LexxyToolbarItem(LexxyToolbarCommand Command)
{
    /// <summary>Gets an optional accessible label and tooltip override.</summary>
    public string? Label { get; init; }
}
