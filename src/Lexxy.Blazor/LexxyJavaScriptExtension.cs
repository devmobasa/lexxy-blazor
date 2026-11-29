namespace Lexxy.Blazor;

/// <summary>Loads one local, versioned JavaScript extension for an editor instance.</summary>
public sealed record LexxyJavaScriptExtension(string ModulePath, string FactoryExport)
{
    /// <summary>Gets the extension protocol version expected from the module.</summary>
    public int ProtocolVersion { get; init; } = 1;

    /// <summary>Gets JSON-compatible string options passed to the factory.</summary>
    public IReadOnlyDictionary<string, string?> Options { get; init; } =
        new Dictionary<string, string?>();
}
