namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    private readonly object _promptRequestLock = new();
    private readonly Dictionary<string, PromptRequest> _promptRequests = new(StringComparer.Ordinal);
    private ILexxyPromptProvider? _configuredPromptProvider;

    internal sealed record PromptItemResult(
        string Key,
        string Label,
        string SearchText,
        string InsertionText,
        BrowserStructuredInsertion[] StructuredInsertions);

    internal async Task<IReadOnlyList<PromptItemResult>> QueryPromptAsync(
        string promptKey,
        string query,
        string sourceInstance,
        long requestSequence,
        long documentGeneration)
    {
        var provider = PromptProvider;
        if (_disposed || provider is null || query.Length > 256)
        {
            return [];
        }

        var prompt = Prompts?.SingleOrDefault(candidate =>
            string.Equals(candidate.Key, promptKey, StringComparison.Ordinal));
        if (prompt is null
            || prompt.SourceMode is LexxyPromptSourceMode.Inline
            || (prompt.SourceMode is LexxyPromptSourceMode.Remote
                && query.Length < prompt.MinimumQueryLength)
            || _desiredDocument?.Generation != documentGeneration)
        {
            return [];
        }

        PromptRequest request;
        lock (_promptRequestLock)
        {
            if (_promptRequests.TryGetValue(promptKey, out var previous))
            {
                if (string.Equals(previous.SourceInstance, sourceInstance, StringComparison.Ordinal)
                    && requestSequence <= previous.Sequence)
                {
                    return [];
                }

                previous.Cancellation.Cancel();
                previous.Cancellation.Dispose();
            }

            var cancellation = CancellationTokenSource.CreateLinkedTokenSource(_lifecycleCancellation.Token);
            request = new PromptRequest(sourceInstance, requestSequence, provider, cancellation);
            _promptRequests[promptKey] = request;
        }

        try
        {
            var items = await provider.GetItemsAsync(promptKey, query, request.Cancellation.Token);
            var normalizedItems = NormalizePromptItems(
                    promptKey,
                    items,
                    prompt.MaximumResults,
                    prompt.InsertionMode,
                    prompt.InsertionMode is LexxyPromptInsertionMode.Structured
                        ? prompt.StructuredKinds
                            .Select((kind, index) => NormalizeEntityKind(
                                $"Prompt '{promptKey}' structured kind {index + 1}",
                                kind))
                            .ToHashSet(StringComparer.Ordinal)
                        : null)
                .Select(static item => new PromptItemResult(
                    item.Key,
                    item.Label,
                    item.SearchText,
                    item.InsertionText,
                    item.StructuredInsertions))
                .ToArray();

            lock (_promptRequestLock)
            {
                if (!_promptRequests.TryGetValue(promptKey, out var current)
                    || !ReferenceEquals(current, request)
                    || !ReferenceEquals(current.Provider, provider)
                    || !ReferenceEquals(_configuredPromptProvider, provider)
                    || !ReferenceEquals(PromptProvider, provider)
                    || _desiredDocument?.Generation != documentGeneration)
                {
                    return [];
                }

                return normalizedItems;
            }
        }
        catch (OperationCanceledException) when (request.Cancellation.IsCancellationRequested)
        {
            return [];
        }
        finally
        {
            lock (_promptRequestLock)
            {
                if (_promptRequests.TryGetValue(promptKey, out var current)
                    && ReferenceEquals(current, request))
                {
                    _promptRequests.Remove(promptKey);
                    request.Cancellation.Dispose();
                }
            }
        }
    }

    internal void CancelPromptQuery(string promptKey, string sourceInstance, long requestSequence)
    {
        lock (_promptRequestLock)
        {
            if (!_promptRequests.TryGetValue(promptKey, out var request)
                || !string.Equals(request.SourceInstance, sourceInstance, StringComparison.Ordinal)
                || requestSequence <= request.Sequence)
            {
                return;
            }

            _promptRequests.Remove(promptKey);
            request.Cancellation.Cancel();
            request.Cancellation.Dispose();
        }
    }

    private void TrackPromptProvider()
    {
        if (ReferenceEquals(_configuredPromptProvider, PromptProvider))
        {
            return;
        }

        lock (_promptRequestLock)
        {
            foreach (var request in _promptRequests.Values)
            {
                request.Cancellation.Cancel();
                request.Cancellation.Dispose();
            }

            _promptRequests.Clear();
            _configuredPromptProvider = PromptProvider;
        }
    }

    private sealed record PromptRequest(
        string SourceInstance,
        long Sequence,
        ILexxyPromptProvider Provider,
        CancellationTokenSource Cancellation);
}
