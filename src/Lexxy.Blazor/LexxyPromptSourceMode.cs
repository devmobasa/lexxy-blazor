namespace Lexxy.Blazor;

/// <summary>Controls when prompt items are obtained.</summary>
public enum LexxyPromptSourceMode
{
    /// <summary>Items are supplied directly by the prompt definition.</summary>
    Inline,

    /// <summary>Items are loaded once from the configured provider when first opened.</summary>
    Deferred,

    /// <summary>The configured provider is queried whenever the search text changes.</summary>
    Remote,
}
