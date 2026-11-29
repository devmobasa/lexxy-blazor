namespace Lexxy.Blazor;

/// <summary>Provides deferred or remotely filtered prompt items for one editor.</summary>
public interface ILexxyPromptProvider
{
    /// <summary>Returns bounded items for the specified prompt and query.</summary>
    ValueTask<IReadOnlyList<LexxyPromptItem>> GetItemsAsync(
        string promptKey,
        string query,
        CancellationToken cancellationToken = default);
}
