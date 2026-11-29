namespace Lexxy.Blazor;

/// <summary>Describes a discovered embed's stable identity and transient editor label.</summary>
/// <param name="Reference">Opaque host-owned reference persisted as a structured embed.</param>
/// <param name="AccessibleText">Accessible description of the embed.</param>
public sealed record LexxyEmbedDiscoveryResult(string Reference, string AccessibleText)
{
    /// <summary>Gets optional text-only editor presentation. AccessibleText is used when omitted.</summary>
    public string? PresentationText { get; init; }
}
