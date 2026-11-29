namespace Lexxy.Blazor;

/// <summary>Discovers host-owned embeds without granting the editor network access.</summary>
public interface ILexxyEmbedProvider
{
    /// <summary>Returns a stable host reference for a normalized HTTP(S) URI, or null when unsupported.</summary>
    ValueTask<LexxyEmbedDiscoveryResult?> DiscoverAsync(Uri candidate, CancellationToken cancellationToken = default);
}
