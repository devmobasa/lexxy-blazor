namespace Lexxy.Blazor;

/// <summary>Describes one host-owned entity inserted by a prompt selection.</summary>
/// <param name="Kind">Host-defined entity kind.</param>
/// <param name="Reference">Opaque, authorization-aware host reference.</param>
/// <param name="AccessibleText">Text exposed for editor presentation and assistive technology.</param>
public sealed record LexxyStructuredInsertion(string Kind, string Reference, string AccessibleText)
{
    /// <summary>Gets optional text-only editor presentation. AccessibleText is used when omitted.</summary>
    public string? PresentationText { get; init; }
}
