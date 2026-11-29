using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    private sealed class BrowserOptions
    {
        public required string InitialValue { get; init; }

        public required BrowserConfiguration Configuration { get; init; }

        public required BrowserRuntime Runtime { get; init; }
    }

    private sealed class BrowserConfiguration
    {
        public string? EditorId { get; init; }

        public string? EditorClass { get; init; }

        public string? Placeholder { get; init; }

        public bool AutoFocus { get; init; }

        public bool Required { get; init; }

        public string? Name { get; init; }

        public int? TabIndex { get; init; }

        public string? AutoCapitalize { get; init; }

        public bool RichText { get; init; }

        public bool Markdown { get; init; }

        public bool MultiLine { get; init; }

        public bool Toolbar { get; init; }

        public BrowserToolbarGroup[]? ToolbarGroups { get; init; }

        public BrowserJavaScriptExtension[]? Extensions { get; init; }

        public bool Attachments { get; init; }

        public string? AttachmentEndpoint { get; init; }

        public string[]? PermittedAttachmentTypes { get; init; }

        public BrowserPromptDefinition[]? Prompts { get; init; }

        public bool Embeds { get; init; }

        public required Dictionary<string, string?> Attributes { get; init; }
    }

    private sealed record BrowserPromptDefinition(
        string Key,
        string Trigger,
        string SourceMode,
        string InsertionMode,
        string[] StructuredKinds,
        BrowserPromptItem[] Items,
        bool SupportsSpacesInSearch,
        string? OnlyAt,
        string EmptyText,
        int MinimumQueryLength,
        int MaximumResults);

    private sealed record BrowserPromptItem(
        string Key,
        string Label,
        string SearchText,
        string InsertionText,
        BrowserStructuredInsertion[] StructuredInsertions);

    internal sealed record BrowserStructuredInsertion(
        string Kind,
        string Reference,
        string AccessibleText,
        string PresentationText);

    private sealed record BrowserToolbarGroup(BrowserToolbarItem[] Items);

    private sealed record BrowserToolbarItem(string Command, string? Label);

    private sealed record BrowserJavaScriptExtension(
        string ModulePath,
        string FactoryExport,
        int ProtocolVersion,
        IReadOnlyDictionary<string, string?> Options);

    private sealed class BrowserRuntime
    {
        public required string AccessibleLabel { get; init; }

        public required string UpdateMode { get; init; }

        public int DebounceDelayMilliseconds { get; init; }

        public int DebounceMaximumWaitMilliseconds { get; init; }

        public int StreamThresholdBytes { get; init; }

        public long MaximumDocumentBytes { get; init; }

        public long DocumentGeneration { get; init; }

        public bool Disabled { get; init; }

        public bool ReadOnly { get; init; }
    }

    private readonly record struct BrowserTransferLimits(
        int StreamThresholdBytes,
        long MaximumDocumentBytes)
    {
        public static BrowserTransferLimits From(BrowserRuntime runtime) =>
            new(runtime.StreamThresholdBytes, runtime.MaximumDocumentBytes);
    }

    private sealed class ReadableTextResult
    {
        public IJSStreamReference? Stream { get; init; }
    }

    private sealed class PreparedValueMetadata
    {
        public required string Token { get; init; }

        public long ByteLength { get; init; }

        public bool RequiresStreaming { get; init; }

        public long Revision { get; init; }

        public long Sequence { get; init; }

        public long DocumentGeneration { get; init; }

        public bool IsBlank { get; init; }
    }

    private enum CommitApplicationSource
    {
        ExplicitFlush,
        BrowserNotification,
    }

    private enum CommitApplicationResult
    {
        Rejected,
        Applied,
        ReentrantDuplicate,
    }

    private sealed class CommitApplicationLease(CommitApplicationLease? childOwner) : IDisposable
    {
        private readonly object _childrenLock = new();
        private readonly SemaphoreSlim _childApplicationLock = new(1, 1);
        private TaskCompletionSource<bool>? _childrenDrained;
        private int _pendingChildren;
        private bool _acceptingChildren = true;

        public CommitApplicationLease? ChildOwner { get; } = childOwner;

        public async ValueTask<bool> TryEnterChildAsync(CancellationToken cancellationToken)
        {
            lock (_childrenLock)
            {
                if (!_acceptingChildren)
                {
                    return false;
                }

                _pendingChildren += 1;
                if (_pendingChildren == 1)
                {
                    _childrenDrained = new TaskCompletionSource<bool>(
                        TaskCreationOptions.RunContinuationsAsynchronously);
                }
            }

            try
            {
                await _childApplicationLock.WaitAsync(cancellationToken);
                return true;
            }
            catch
            {
                CompleteChild();
                throw;
            }
        }

        public void ExitChild()
        {
            _childApplicationLock.Release();
            CompleteChild();
        }

        public Task StopAcceptingChildrenAndWaitAsync()
        {
            lock (_childrenLock)
            {
                _acceptingChildren = false;
                return _pendingChildren == 0
                    ? Task.CompletedTask
                    : _childrenDrained!.Task;
            }
        }

        public void Dispose() => _childApplicationLock.Dispose();

        private void CompleteChild()
        {
            TaskCompletionSource<bool>? childrenDrained = null;
            lock (_childrenLock)
            {
                _pendingChildren -= 1;
                if (_pendingChildren == 0)
                {
                    childrenDrained = _childrenDrained;
                    _childrenDrained = null;
                }
            }

            childrenDrained?.TrySetResult(true);
        }
    }

    private sealed class CommitApplicationAttempt(CommitApplicationIdentity application)
    {
        private int _active = 1;

        public CommitApplicationIdentity Application { get; } = application;

        public bool IsActive => Volatile.Read(ref _active) != 0;

        public void Deactivate() => Volatile.Write(ref _active, 0);
    }

    private sealed record CommitApplicationIdentity(
        long Sequence,
        long DocumentGeneration,
        string Value,
        long Revision,
        bool IsBlank)
    {
        public bool HasSameKey(CommitApplicationIdentity other) =>
            Sequence == other.Sequence
            && DocumentGeneration == other.DocumentGeneration;
    }

    private sealed class BrowserSession(
        IJSObjectReference module,
        IJSObjectReference editorHandle,
        DotNetObjectReference<LexxyJsCallbacks> dotNetReference)
    {
        private int _disposeStarted;

        public IJSObjectReference Module { get; } = module;

        public IJSObjectReference EditorHandle { get; } = editorHandle;

        public DotNetObjectReference<LexxyJsCallbacks> DotNetReference { get; } = dotNetReference;

        public bool TryBeginDispose() => Interlocked.Exchange(ref _disposeStarted, 1) == 0;
    }

    private sealed record BrowserInitialization(PreparedValue Value);

    private sealed class PendingBrowserCreation(IJSObjectReference module, string token)
    {
        private readonly Lazy<Task> _cancelTask = new(
            () => CancelCoreAsync(module, token));

        public IJSObjectReference Module { get; } = module;

        public string Token { get; } = token;

        public Task CancelAsync() => _cancelTask.Value;

        private static async Task CancelCoreAsync(IJSObjectReference module, string token)
        {
            try
            {
                await module.InvokeVoidAsync(LexxyJsProtocol.Operation.CancelCreate, token);
            }
            catch (JSDisconnectedException)
            {
                // A disconnected circuit cannot deliver browser-side cancellation.
            }
            catch (JSException)
            {
                // The acquisition continuation still owns late-resource cleanup.
            }
            catch (ObjectDisposedException)
            {
                // The acquisition path already disposed the module.
            }
            catch (TaskCanceledException)
            {
                // The acquisition continuation still owns late-resource cleanup.
            }
        }
    }

    private sealed record BrowserSynchronizationInput(
        long SynchronizationGeneration,
        DocumentParameterState Document,
        BrowserOptions Options,
        string ConfigurationSignature,
        string RuntimeSignature);

    private sealed record DocumentParameterState(
        long Generation,
        string Value,
        string? DocumentKey,
        string? SourceValue,
        bool RequiresCanonicalCorrection);

    private sealed record CanonicalCorrection(
        long SourceGeneration,
        string? DocumentKey,
        string? SourceValue,
        string CanonicalValue,
        bool DeliveryCompleted,
        bool DeliveryInProgress);

    private sealed record PreparedValue(
        string Token,
        string Html,
        long Revision,
        long Sequence,
        long DocumentGeneration,
        bool IsBlank);
}
