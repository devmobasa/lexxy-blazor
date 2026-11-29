using System.Reflection;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.RenderTree;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.JSInterop;

#pragma warning disable BL0006 // A minimal renderer is intentional for deterministic component lifecycle tests.

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyEditorConcurrencyTests
{
    private static readonly TimeSpan TestTimeout = TimeSpan.FromSeconds(5);

    private static async Task WaitUntilAsync(Func<bool> predicate)
    {
        using var timeout = new CancellationTokenSource(TestTimeout);
        while (!predicate())
        {
            await Task.Delay(1, timeout.Token);
        }
    }

    private static LexxyEditor CreateEditor(GatedJsRuntime runtime)
    {
        var editor = new LexxyEditor();
        var property = typeof(LexxyEditor).GetProperty(
            "JSRuntime",
            BindingFlags.Instance | BindingFlags.NonPublic)
            ?? throw new InvalidOperationException("LexxyEditor.JSRuntime was not found.");
        property.SetValue(editor, new RuntimeReference(runtime));
        return editor;
    }

    private static ParameterView Parameters(
        string? value,
        string? documentKey = null,
        Action<string>? onValueChanged = null,
        Action? onInitialized = null,
        Func<Task>? onInitializedAsync = null,
        Func<string, Task>? onValueChangedAsync = null,
        Action<LexxyCommitEventArgs>? onCommit = null,
        Action<LexxyChangeEventArgs>? onChange = null,
        bool richText = true,
        Action? onFocus = null,
        Func<LexxyCommitEventArgs, Task>? onCommitAsync = null,
        Action<string>? onError = null,
        int streamThresholdBytes = 16 * 1024,
        long maximumDocumentBytes = 1024 * 1024,
        IReadOnlyDictionary<string, object>? additionalAttributes = null)
    {
        var receiver = new object();
        return ParameterView.FromDictionary(new Dictionary<string, object?>
        {
            [nameof(LexxyEditor.Value)] = value,
            [nameof(LexxyEditor.DocumentKey)] = documentKey,
            [nameof(LexxyEditor.UpdateMode)] = LexxyUpdateMode.Explicit,
            [nameof(LexxyEditor.RichText)] = richText,
            [nameof(LexxyEditor.StreamThresholdBytes)] = streamThresholdBytes,
            [nameof(LexxyEditor.MaximumDocumentBytes)] = maximumDocumentBytes,
            [nameof(LexxyEditor.AdditionalAttributes)] = additionalAttributes,
            [nameof(LexxyEditor.ValueChanged)] = onValueChangedAsync is not null
                ? EventCallback.Factory.Create(receiver, onValueChangedAsync)
                : onValueChanged is not null
                    ? EventCallback.Factory.Create(receiver, onValueChanged)
                    : default(EventCallback<string>),
            [nameof(LexxyEditor.OnEditorInitialized)] = onInitializedAsync is not null
                ? EventCallback.Factory.Create(receiver, onInitializedAsync)
                : onInitialized is not null
                    ? EventCallback.Factory.Create(receiver, onInitialized)
                    : default(EventCallback),
            [nameof(LexxyEditor.OnCommit)] = onCommitAsync is not null
                ? EventCallback.Factory.Create(receiver, onCommitAsync)
                : onCommit is not null
                    ? EventCallback.Factory.Create(receiver, onCommit)
                    : default(EventCallback<LexxyCommitEventArgs>),
            [nameof(LexxyEditor.OnChange)] = onChange is not null
                ? EventCallback.Factory.Create(receiver, onChange)
                : default(EventCallback<LexxyChangeEventArgs>),
            [nameof(LexxyEditor.OnFocus)] = onFocus is not null
                ? EventCallback.Factory.Create(receiver, onFocus)
                : default(EventCallback),
            [nameof(LexxyEditor.OnError)] = onError is not null
                ? EventCallback.Factory.Create(receiver, onError)
                : default(EventCallback<string>),
        });
    }

    private sealed class TestRenderer : Renderer
    {
        public TestRenderer()
            : base(new ServiceCollection().BuildServiceProvider(), NullLoggerFactory.Instance)
        {
        }

        public override Dispatcher Dispatcher { get; } = Dispatcher.CreateDefault();

        public Exception? UnhandledException { get; private set; }

        public void ClearUnhandledException() => UnhandledException = null;

        public Task<int> AttachAsync(IComponent component) =>
            Dispatcher.InvokeAsync(() => AssignRootComponentId(component));

        public Task RenderAsync(int componentId, ParameterView parameters) =>
            Dispatcher.InvokeAsync(() => RenderRootComponentAsync(componentId, parameters));

        protected override Task UpdateDisplayAsync(in RenderBatch renderBatch) => Task.CompletedTask;

        protected override void HandleException(Exception exception)
        {
            UnhandledException = exception;
        }
    }

    private sealed class RuntimeReference(GatedJsRuntime runtime) : IJSRuntime
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            runtime.InvokeAsync<TValue>(identifier, args);

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken, object?[]? args) =>
            runtime.InvokeAsync<TValue>(identifier, args, cancellationToken);
    }

    private sealed class ModuleReference(FakeModule module) : IJSObjectReference
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            module.InvokeAsync<TValue>(identifier, args);

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken, object?[]? args) =>
            module.InvokeAsync<TValue>(identifier, args, cancellationToken);

        public ValueTask DisposeAsync() => module.DisposeAsync();
    }

    private sealed class GatedJsRuntime
    {
        public OperationGate ImportGate { get; } = new();

        public FakeModule Module { get; } = new();

        public Func<string, string> Canonicalize
        {
            get => Module.Canonicalize;
            init => Module.Canonicalize = value;
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            InvokeAsync<TValue>(identifier, args, CancellationToken.None);

        public ValueTask<TValue> InvokeAsync<TValue>(
            string identifier,
            object?[]? args,
            CancellationToken cancellationToken) =>
            new(InvokeCoreAsync<TValue>(identifier, cancellationToken));

        private async Task<TValue> InvokeCoreAsync<TValue>(
            string identifier,
            CancellationToken cancellationToken)
        {
            Assert.Equal("import", identifier);
            await ImportGate.WaitAsync(cancellationToken);
            return (TValue)(object)new ModuleReference(Module);
        }
    }

    private sealed class FakeModule
    {
        private readonly Dictionary<string, Snapshot> _snapshots = [];
        private readonly Queue<PendingAutomaticCommit> _automaticCommitQueue = [];
        private long _nextToken;
        private long _revision;
        private long _sequence;
        private long _committedSequence;
        private long _documentGeneration;
        private string _committedValue = string.Empty;
        private DotNetObjectReference<LexxyJsCallbacks>? _dotNetReference;
        private bool _attachNotificationPending;
        private bool _focused;
        private bool _focusNotificationPending;
        private bool _creationPending;
        private string? _pendingCreationToken;
        private AutomaticCommitRequest? _automaticCommitRetry;
        private bool _automaticCommitActive;
        private AutomaticCommitRequest? _uncertainAutomaticCommit;
        private TaskCompletionSource<bool>? _reconfigurationSettled;
        private int _readFailuresRemaining;
        private int _acknowledgementFailuresRemaining;
        private int _atomicMutationCompletionFailuresRemaining;

        public OperationGate CreateGate { get; } = new();

        public OperationGate CreateResultGate { get; } = new();

        public OperationGate ClaimCreateGate { get; } = new();

        public OperationGate CancelCreateGate { get; } = new();

        public OperationGate ReconfigureGate { get; } = new();

        public OperationGate ReadGate { get; } = new();

        public OperationGate PrepareGate { get; } = new();

        public OperationGate SetValueGate { get; } = new();

        public OperationGate SetValueAndRuntimeGate { get; } = new();

        public OperationGate UpdateRuntimeGate { get; } = new();

        public FakeHandle Handle { get; } = new();

        public Func<string, string> Canonicalize { get; set; } = static value => value;

        public Func<string, string> CanonicalizeRemountedValue { get; set; } = static value => value;

        public int ProtocolVersion { get; set; } = LexxyJsProtocol.Version;

        public string BrowserHtml { get; private set; } = string.Empty;

        public string ReadableText { get; set; } = string.Empty;

        public FakeStreamReference? LastTextStream { get; private set; }

        public string? FailingCommand { get; set; }

        public bool ForceStreaming { get; set; }

        public long? ReportedByteLength { get; set; }

        public bool IsDirty { get; private set; }

        public List<string> ReconfigureValues { get; } = [];

        public int ReconfigureCount { get; private set; }

        public List<string> SetValues { get; } = [];

        public int CreateCount { get; private set; }

        public int AttachCount { get; private set; }

        public int PrepareCount { get; private set; }

        public int StreamReadCount { get; private set; }

        public int BridgeDisposeCount { get; private set; }

        public int CancelCreateCount { get; private set; }

        public int ClaimCreateCount { get; private set; }

        public int CanceledUnclaimedCreationCount { get; private set; }

        public int DisposeCount { get; private set; }

        public int UndoCount { get; private set; }

        public int RedoCount { get; private set; }

        public int InsertEmbedCount { get; private set; }

        public List<string> InsertedTexts { get; } = [];

        public List<string> InsertedHtmlFragments { get; } = [];

        public int SnapshotCount => _snapshots.Count;

        public bool HasUnclaimedCreation => _creationPending;

        public long DocumentGeneration => _documentGeneration;

        public void FailNextRead() => Interlocked.Exchange(ref _readFailuresRemaining, 1);

        public void FailNextAcknowledgement() =>
            Interlocked.Exchange(ref _acknowledgementFailuresRemaining, 1);

        public void FailNextAtomicMutationCompletion() =>
            Interlocked.Exchange(ref _atomicMutationCompletionFailuresRemaining, 1);

        public string CommittedValue => _committedValue;

        public long CommittedSequence => _committedSequence;

        public long Revision => _revision;

        public long Sequence => _sequence;

        public bool HasAutomaticCommitRetry => _automaticCommitRetry is not null;

        public bool HasUncertainAutomaticCommit => _uncertainAutomaticCommit is not null;

        public void ExpireAutomaticCommitRetry() => _automaticCommitRetry = null;

        public async Task DispatchAttachNotificationAsync()
        {
            if (!_attachNotificationPending || _dotNetReference is null)
            {
                return;
            }

            _attachNotificationPending = false;
            await DispatchChangeNotificationAsync();
        }

        public async Task DispatchChangeNotificationAsync()
        {
            if (_dotNetReference is null)
            {
                return;
            }

            await _dotNetReference.Value.NotifyChangedAsync(
                _revision,
                IsDirty,
                string.IsNullOrEmpty(BrowserHtml),
                canUndo: IsDirty,
                canRedo: false,
                sequence: _sequence,
                documentGeneration: _documentGeneration);
        }

        public void Edit(string html)
        {
            BrowserHtml = Canonicalize(html);
            _revision += 1;
            _sequence += 1;
            IsDirty = _automaticCommitActive
                || _automaticCommitRetry is not null
                || _uncertainAutomaticCommit is not null
                || !string.Equals(BrowserHtml, _committedValue, StringComparison.Ordinal);
        }

        public BrowserCommit CaptureBrowserCommit() => new(
            BrowserHtml,
            _revision,
            _sequence,
            _documentGeneration);

        public AutomaticCommitRequest CaptureAutomaticCommitRequest() => new(
            _sequence,
            _documentGeneration);

        public Task<bool> TryCompleteAutomaticCommitAsync(AutomaticCommitRequest request)
        {
            if (!MatchesCurrentIdentity(request)
                || (!IsDirty && !_automaticCommitActive && _automaticCommitQueue.Count == 0))
            {
                if (ReferenceEquals(_automaticCommitRetry, request))
                {
                    _automaticCommitRetry = null;
                }

                return Task.FromResult(false);
            }

            if (_automaticCommitRetry is not null
                && !MatchesIdentity(_automaticCommitRetry, request))
            {
                _automaticCommitRetry = null;
            }

            var pending = new PendingAutomaticCommit(request);
            _automaticCommitQueue.Enqueue(pending);
            if (!_automaticCommitActive)
            {
                _ = DrainAutomaticCommitQueueAsync();
            }

            return pending.Completion.Task;
        }

        private async Task DrainAutomaticCommitQueueAsync()
        {
            _automaticCommitActive = true;
            try
            {
                while (_automaticCommitQueue.TryDequeue(out var pending))
                {
                    await WaitForReconfigurationAsync();
                    var request = pending.Request;
                    if (!IsDirty || !MatchesCurrentIdentity(request))
                    {
                        if (ReferenceEquals(_automaticCommitRetry, request))
                        {
                            _automaticCommitRetry = null;
                        }

                        pending.Completion.TrySetResult(false);
                        continue;
                    }

                    request.Snapshot ??= CaptureBrowserCommit();
                    bool accepted;
                    try
                    {
                        accepted = await CompleteBrowserCommitAsync(request.Snapshot);
                    }
                    catch
                    {
                        // JavaScript interop converts a rejected callback invocation to
                        // a failed commit result so the exact request can be retried.
                        accepted = false;
                    }

                    await WaitForReconfigurationAsync();

                    if (accepted)
                    {
                        if (_uncertainAutomaticCommit is not null
                            && request.DocumentGeneration == _uncertainAutomaticCommit.DocumentGeneration
                            && request.Sequence >= _uncertainAutomaticCommit.Sequence)
                        {
                            _uncertainAutomaticCommit = null;
                        }
                    }
                    else if (request.DocumentGeneration == _documentGeneration
                        && request.Sequence >= _committedSequence)
                    {
                        _uncertainAutomaticCommit = request;
                    }

                    if (accepted || !MatchesCurrentValue(request))
                    {
                        if (ReferenceEquals(_automaticCommitRetry, request))
                        {
                            _automaticCommitRetry = null;
                        }
                    }
                    else
                    {
                        _automaticCommitRetry = request;
                    }

                    pending.Completion.TrySetResult(accepted);
                }
            }
            finally
            {
                _automaticCommitActive = false;
            }
        }

        public Task<bool> RetryAutomaticCommitAsync()
        {
            var retry = _automaticCommitRetry;
            return retry is null
                ? Task.FromResult(false)
                : TryCompleteAutomaticCommitAsync(retry);
        }

        public async Task<bool> CompleteBrowserCommitAsync(BrowserCommit commit)
        {
            if (_dotNetReference is null)
            {
                throw new InvalidOperationException("The fake browser is not attached.");
            }

            var accepted = await _dotNetReference.Value.NotifyCommittedAsync(
                commit.Html,
                commit.Revision,
                string.IsNullOrEmpty(commit.Html),
                commit.Sequence,
                commit.DocumentGeneration);
            if (accepted && commit.Sequence >= _committedSequence)
            {
                _committedValue = commit.Html;
                _committedSequence = commit.Sequence;
            }

            IsDirty = _sequence != _committedSequence
                || !string.Equals(BrowserHtml, _committedValue, StringComparison.Ordinal);
            return accepted;
        }

        private bool MatchesCurrentValue(AutomaticCommitRequest request) =>
            IsDirty
            && MatchesCurrentIdentity(request);

        private bool MatchesCurrentIdentity(AutomaticCommitRequest request) =>
            request.Sequence == _sequence
            && request.DocumentGeneration == _documentGeneration;

        private static bool MatchesIdentity(
            AutomaticCommitRequest left,
            AutomaticCommitRequest right) =>
            left.Sequence == right.Sequence
            && left.DocumentGeneration == right.DocumentGeneration;

        private async Task WaitForReconfigurationAsync()
        {
            while (_reconfigurationSettled is not null)
            {
                await _reconfigurationSettled.Task;
            }
        }

        public void FocusBeforeAttach()
        {
            _focused = true;
            _focusNotificationPending = true;
        }

        public void Focus() => _focused = true;

        public async Task<bool> TryCommitBlurredValueAsync(Task blurNotification)
        {
            var blurredSequence = _sequence;
            var blurredDocumentGeneration = _documentGeneration;
            var wasDirty = IsDirty;
            _focused = false;

            await blurNotification;
            if (_focused
                || _sequence != blurredSequence
                || _documentGeneration != blurredDocumentGeneration
                || !wasDirty
                || !IsDirty)
            {
                return false;
            }

            return await CompleteBrowserCommitAsync(CaptureBrowserCommit());
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            InvokeAsync<TValue>(identifier, args, CancellationToken.None);

        public ValueTask<TValue> InvokeAsync<TValue>(
            string identifier,
            object?[]? args,
            CancellationToken cancellationToken) =>
            new(InvokeCoreAsync<TValue>(identifier, args ?? [], cancellationToken));

        public ValueTask DisposeAsync()
        {
            DisposeCount += 1;
            return ValueTask.CompletedTask;
        }

        private async Task<TValue> InvokeCoreAsync<TValue>(
            string identifier,
            object?[] args,
            CancellationToken cancellationToken)
        {
            if (identifier == FailingCommand)
            {
                throw new JSException($"Failed {identifier}.");
            }

            switch (identifier)
            {
                case "getProtocolVersion":
                    return (TValue)(object)ProtocolVersion;

                case "readTextForTransfer":
                    var textResult = Activator.CreateInstance<TValue>();
                    if (ReadableText.Length > 0)
                    {
                        LastTextStream = new FakeStreamReference(ReadableText);
                        SetProperty(textResult!, "Stream", LastTextStream);
                    }
                    return textResult;

                case "undo":
                    UndoCount += 1;
                    return default!;

                case "redo":
                    RedoCount += 1;
                    return default!;

                case "insertText":
                    InsertedTexts.Add((string)args[1]!);
                    return default!;

                case "insertHtml":
                    InsertedHtmlFragments.Add((string)args[1]!);
                    return default!;

                case "insertEmbed":
                    InsertEmbedCount += 1;
                    return (TValue)(object)true;

                case "create":
                    CreateCount += 1;
                    var options = args[1] ?? throw new InvalidOperationException("Missing browser options.");
                    var creationToken = (string)args[2]!;
                    var initialValue = GetProperty<string>(options, "InitialValue");
                    var initialSnapshotToken = (string)args[3]!;
                    _documentGeneration = GetDocumentGeneration(options);
                    _pendingCreationToken = creationToken;
                    await CreateGate.WaitAsync(cancellationToken);
                    BrowserHtml = Canonicalize(initialValue);
                    _committedValue = BrowserHtml;
                    _committedSequence = _sequence;
                    IsDirty = false;
                    _uncertainAutomaticCommit = null;
                    CaptureSnapshot(initialSnapshotToken);
                    _creationPending = true;
                    await CreateResultGate.WaitAsync(cancellationToken);
                    return (TValue)(object)Handle;

                case "claimCreate":
                    ClaimCreateCount += 1;
                    var claimed = _creationPending
                        && ReferenceEquals(args[0], Handle)
                        && string.Equals(args[1] as string, _pendingCreationToken, StringComparison.Ordinal);
                    if (claimed)
                    {
                        _creationPending = false;
                        _pendingCreationToken = null;
                    }

                    await ClaimCreateGate.WaitAsync(cancellationToken);
                    return (TValue)(object)claimed;

                case "attachDotNetReference":
                    AttachCount += 1;
                    _dotNetReference = (DotNetObjectReference<LexxyJsCallbacks>)args[1]!;
                    _attachNotificationPending = true;
                    if (_focused && _focusNotificationPending)
                    {
                        _focusNotificationPending = false;
                        await _dotNetReference.Value.NotifyFocusAsync();
                    }

                    return default!;

                case "focus":
                    return default!;

                case "updateRuntime":
                    _documentGeneration = GetProperty<long>(args[1]!, "DocumentGeneration");
                    await UpdateRuntimeGate.WaitAsync(cancellationToken);
                    return default!;

                case "prepareValue":
                    PrepareCount += 1;
                    var token = args.Length > 1 && args[1] is string requestedToken
                        ? requestedToken
                        : (++_nextToken).ToString(System.Globalization.CultureInfo.InvariantCulture);
                    await PrepareGate.WaitAsync(cancellationToken);
                    if (!_snapshots.TryGetValue(token, out var snapshot))
                    {
                        snapshot = CaptureSnapshot(token);
                    }

                    return CreateMetadata<TValue>(snapshot);

                case "readPreparedValue":
                    var readToken = (string)args[1]!;
                    await ReadGate.WaitAsync(cancellationToken);
                    ThrowIfReadFailureRequested();
                    var captured = _snapshots[readToken];
                    return (TValue)(object)captured.Html;

                case "readPreparedValueAsStream":
                    StreamReadCount += 1;
                    var streamToken = (string)args[1]!;
                    await ReadGate.WaitAsync(cancellationToken);
                    ThrowIfReadFailureRequested();
                    var streamedSnapshot = _snapshots[streamToken];
                    return (TValue)(object)new FakeStreamReference(streamedSnapshot.Html);

                case "acknowledgePreparedValue":
                    if (Interlocked.Exchange(ref _acknowledgementFailuresRemaining, 0) != 0)
                    {
                        throw new InvalidOperationException("Transient acknowledgement failure.");
                    }

                    var acknowledgedToken = (string)args[1]!;
                    var acknowledgedSnapshot = _snapshots[acknowledgedToken];
                    if (acknowledgedSnapshot.Sequence >= _committedSequence)
                    {
                        _committedValue = acknowledgedSnapshot.Html;
                        _committedSequence = acknowledgedSnapshot.Sequence;
                    }

                    IsDirty = _sequence != _committedSequence
                        || !string.Equals(BrowserHtml, _committedValue, StringComparison.Ordinal);
                    _snapshots.Remove(acknowledgedToken);
                    return default!;

                case "retainPreparedValue":
                    _ = _snapshots[(string)args[1]!];
                    return default!;

                case "releasePreparedValue":
                    _snapshots.Remove((string)args[1]!);
                    return default!;

                case "setValue":
                    var setValue = (string)args[1]!;
                    var setValueSnapshotToken = (string)args[2]!;
                    SetValues.Add(setValue);
                    await SetValueGate.WaitAsync(cancellationToken);
                    BrowserHtml = Canonicalize(setValue);
                    _sequence += 1;
                    _committedValue = BrowserHtml;
                    _committedSequence = _sequence;
                    IsDirty = false;
                    _uncertainAutomaticCommit = null;
                    CaptureSnapshot(setValueSnapshotToken);
                    return default!;

                case "setValueAndUpdateRuntime":
                    var atomicValue = (string)args[1]!;
                    var atomicSnapshotToken = (string)args[3]!;
                    SetValues.Add(atomicValue);
                    BrowserHtml = Canonicalize(atomicValue);
                    _sequence += 1;
                    _committedValue = BrowserHtml;
                    _committedSequence = _sequence;
                    IsDirty = false;
                    _uncertainAutomaticCommit = null;
                    _documentGeneration = GetProperty<long>(args[2]!, "DocumentGeneration");
                    CaptureSnapshot(atomicSnapshotToken);
                    await SetValueAndRuntimeGate.WaitAsync(cancellationToken);
                    if (Interlocked.Exchange(ref _atomicMutationCompletionFailuresRemaining, 0) != 0)
                    {
                        throw new InvalidOperationException("Transient mutation completion failure.");
                    }

                    return default!;

                case "reconfigure":
                    ReconfigureCount += 1;
                    _documentGeneration = GetDocumentGeneration(args[1]!);
                    var replacement = args[2] as string;
                    var reconfigureSnapshotToken = args[3] as string;
                    var preservedLogicalValue = BrowserHtml;
                    var preservedSequence = _sequence;
                    if (replacement is not null)
                    {
                        ReconfigureValues.Add(replacement);
                    }

                    var reconfigurationSettled = new TaskCompletionSource<bool>(
                        TaskCreationOptions.RunContinuationsAsynchronously);
                    _reconfigurationSettled = reconfigurationSettled;
                    try
                    {
                        await ReconfigureGate.WaitAsync(cancellationToken);
                        if (replacement is not null)
                        {
                            BrowserHtml = Canonicalize(replacement);
                            _sequence += 1;
                            _committedValue = BrowserHtml;
                            _committedSequence = _sequence;
                            IsDirty = false;
                            _uncertainAutomaticCommit = null;
                            CaptureSnapshot(reconfigureSnapshotToken!);
                        }
                        else
                        {
                            var remountedValue = CanonicalizeRemountedValue(BrowserHtml);
                            BrowserHtml = remountedValue;
                            IsDirty = _uncertainAutomaticCommit is not null
                                || IsDirty
                                || !string.Equals(remountedValue, _committedValue, StringComparison.Ordinal);
                            if (!string.Equals(remountedValue, preservedLogicalValue, StringComparison.Ordinal)
                                && _sequence <= preservedSequence)
                            {
                                _revision += 1;
                                _sequence = preservedSequence + 1;
                            }
                        }
                    }
                    finally
                    {
                        if (ReferenceEquals(_reconfigurationSettled, reconfigurationSettled))
                        {
                            _reconfigurationSettled = null;
                        }

                        reconfigurationSettled.TrySetResult(true);
                    }

                    return default!;

                case "dispose":
                    BridgeDisposeCount += 1;
                    _snapshots.Clear();
                    _dotNetReference = null;
                    _attachNotificationPending = false;
                    _focused = false;
                    _focusNotificationPending = false;
                    return default!;

                case "cancelCreate":
                    CancelCreateCount += 1;
                    await CancelCreateGate.WaitAsync(cancellationToken);
                    if (string.Equals(args[0] as string, _pendingCreationToken, StringComparison.Ordinal))
                    {
                        _pendingCreationToken = null;
                        if (_creationPending)
                        {
                            CanceledUnclaimedCreationCount += 1;
                            _snapshots.Clear();
                        }

                        _creationPending = false;
                    }

                    CreateGate.Release();
                    CreateResultGate.Release();
                    return default!;

                default:
                    throw new InvalidOperationException($"Unexpected JS invocation '{identifier}'.");
            }
        }

        private TValue CreateMetadata<TValue>(Snapshot snapshot)
        {
            var result = Activator.CreateInstance(typeof(TValue), nonPublic: true)
                ?? throw new InvalidOperationException($"Cannot create {typeof(TValue)}.");
            SetProperty(result, "Token", snapshot.Token);
            SetProperty(
                result,
                "ByteLength",
                ReportedByteLength ?? System.Text.Encoding.UTF8.GetByteCount(snapshot.Html));
            SetProperty(result, "RequiresStreaming", ForceStreaming);
            SetProperty(result, "Revision", snapshot.Revision);
            SetProperty(result, "Sequence", snapshot.Sequence);
            SetProperty(result, "DocumentGeneration", snapshot.DocumentGeneration);
            SetProperty(result, "IsBlank", string.IsNullOrEmpty(snapshot.Html));
            return (TValue)result;
        }

        private void ThrowIfReadFailureRequested()
        {
            if (Interlocked.Exchange(ref _readFailuresRemaining, 0) != 0)
            {
                throw new InvalidOperationException("Transient prepared-value read failure.");
            }
        }

        private Snapshot CaptureSnapshot(string token)
        {
            var snapshot = new Snapshot(
                token,
                BrowserHtml,
                _revision,
                _sequence,
                _documentGeneration);
            _snapshots.Add(token, snapshot);
            return snapshot;
        }

        private static T GetProperty<T>(object instance, string name) =>
            (T)(instance.GetType().GetProperty(name)?.GetValue(instance)
                ?? throw new InvalidOperationException($"Property '{name}' was not found."));

        private static long GetDocumentGeneration(object options) =>
            GetProperty<long>(GetProperty<object>(options, "Runtime"), "DocumentGeneration");

        private static void SetProperty(object instance, string name, object value)
        {
            var property = instance.GetType().GetProperty(name)
                ?? throw new InvalidOperationException($"Property '{name}' was not found.");
            property.SetValue(instance, value);
        }
    }

    private sealed class FakeHandle : IJSObjectReference
    {
        public int DisposeCount { get; private set; }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            throw new NotSupportedException();

        public ValueTask<TValue> InvokeAsync<TValue>(
            string identifier,
            CancellationToken cancellationToken,
            object?[]? args) =>
            throw new NotSupportedException();

        public ValueTask DisposeAsync()
        {
            DisposeCount += 1;
            return ValueTask.CompletedTask;
        }
    }

    private sealed class FakeStreamReference(string html) : IJSStreamReference
    {
        private readonly byte[] _bytes = System.Text.Encoding.UTF8.GetBytes(html);

        public long Length => _bytes.LongLength;

        public bool IsDisposed { get; private set; }

        public ValueTask<Stream> OpenReadStreamAsync(
            long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            cancellationToken.ThrowIfCancellationRequested();
            ArgumentOutOfRangeException.ThrowIfLessThan(maxAllowedSize, Length);

            return ValueTask.FromResult<Stream>(new MemoryStream(_bytes, writable: false));
        }

        public ValueTask DisposeAsync()
        {
            IsDisposed = true;
            return ValueTask.CompletedTask;
        }
    }

    private sealed class OperationGate
    {
        private TaskCompletionSource<bool>? _release;

        public TaskCompletionSource<bool> Started { get; private set; } = NewCompletionSource();

        public void Pause()
        {
            Started = NewCompletionSource();
            _release = NewCompletionSource();
        }

        public async Task WaitAsync(CancellationToken cancellationToken = default)
        {
            Started.TrySetResult(true);
            if (_release is not null)
            {
                await _release.Task.WaitAsync(cancellationToken);
            }
        }

        public void Release() => _release?.TrySetResult(true);

        private static TaskCompletionSource<bool> NewCompletionSource() =>
            new(TaskCreationOptions.RunContinuationsAsynchronously);
    }

    private sealed record Snapshot(
        string Token,
        string Html,
        long Revision,
        long Sequence,
        long DocumentGeneration);

    private sealed record BrowserCommit(
        string Html,
        long Revision,
        long Sequence,
        long DocumentGeneration);

    private sealed class AutomaticCommitRequest(long sequence, long documentGeneration)
    {
        public long Sequence { get; } = sequence;

        public long DocumentGeneration { get; } = documentGeneration;

        public BrowserCommit? Snapshot { get; set; }
    }

    private sealed class PendingAutomaticCommit(AutomaticCommitRequest request)
    {
        public AutomaticCommitRequest Request { get; } = request;

        public TaskCompletionSource<bool> Completion { get; } = new(
            TaskCreationOptions.RunContinuationsAsynchronously);
    }
}

#pragma warning restore BL0006
