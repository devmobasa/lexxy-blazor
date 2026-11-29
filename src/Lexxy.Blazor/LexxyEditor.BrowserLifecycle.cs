using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    private async Task<BrowserInitialization?> AcquireAndPublishBrowserSessionAsync(
        BrowserOptions options)
    {
        var cancellationToken = _lifecycleCancellation.Token;
        IJSObjectReference? module = null;
        IJSObjectReference? editorHandle = null;
        DotNetObjectReference<LexxyJsCallbacks>? dotNetReference = null;
        BrowserSession? session = null;
        var published = false;

        try
        {
            module = await JSRuntime.InvokeAsync<IJSObjectReference>(
                "import",
                cancellationToken,
                LexxyJsProtocol.ModulePath);
            var protocolVersion = await module.InvokeAsync<int>(
                LexxyJsProtocol.Operation.GetProtocolVersion,
                cancellationToken);
            if (protocolVersion != LexxyJsProtocol.Version)
            {
                throw new InvalidOperationException(
                    $"Lexxy browser protocol {protocolVersion} is incompatible with expected version {LexxyJsProtocol.Version}.");
            }
            if (IsDisposalStarted())
            {
                await DisposeBrowserResourcesAsync(module, null, null);
                return null;
            }

            var creationToken = Guid.NewGuid().ToString("N");
            var initialSnapshotToken = Guid.NewGuid().ToString("N");
            var pendingCreation = new PendingBrowserCreation(module, creationToken);
            var creationAborted = false;
            lock (_lifecycleLock)
            {
                if (_disposed)
                {
                    creationAborted = true;
                }
                else
                {
                    _pendingBrowserCreation = pendingCreation;
                }
            }

            if (creationAborted)
            {
                await DisposeBrowserResourcesAsync(module, null, null);
                return null;
            }

            var creationClaimed = false;
            try
            {
                editorHandle = await module.InvokeAsync<IJSObjectReference>(
                    LexxyJsProtocol.Operation.Create,
                    cancellationToken,
                    _hostElement,
                    options,
                    creationToken,
                    initialSnapshotToken);

                creationClaimed = await module.InvokeAsync<bool>(
                    LexxyJsProtocol.Operation.ClaimCreate,
                    cancellationToken,
                    editorHandle,
                    creationToken);
                if (!creationClaimed)
                {
                    cancellationToken.ThrowIfCancellationRequested();
                    throw new InvalidOperationException(
                        "The Lexxy browser creation could not be claimed.");
                }
            }
            finally
            {
                lock (_lifecycleLock)
                {
                    if (ReferenceEquals(_pendingBrowserCreation, pendingCreation))
                    {
                        _pendingBrowserCreation = null;
                    }
                }

                if (!creationClaimed)
                {
                    await CancelPendingCreationAsync(pendingCreation);
                }
            }

            dotNetReference = DotNetObjectReference.Create(new LexxyJsCallbacks(this));
            session = new BrowserSession(module, editorHandle, dotNetReference);

            if (IsDisposalStarted())
            {
                await DisposeBrowserSessionAsync(session);
                return null;
            }

            var initialValue = await ReadAndReleaseBrowserValueAsync(
                session,
                BrowserTransferLimits.From(options.Runtime),
                initialSnapshotToken,
                cancellationToken);

            lock (_lifecycleLock)
            {
                if (!_disposed)
                {
                    _browserSession = session;
                    published = true;
                }
            }

            if (!published)
            {
                await DisposeBrowserSessionAsync(session);
                return null;
            }

            await module.InvokeVoidAsync(
                LexxyJsProtocol.Operation.AttachDotNetReference,
                cancellationToken,
                editorHandle,
                dotNetReference);

            return _disposed ? null : new BrowserInitialization(initialValue);
        }
        catch
        {
            if (published)
            {
                lock (_lifecycleLock)
                {
                    if (ReferenceEquals(_browserSession, session))
                    {
                        _browserSession = null;
                    }
                }
            }

            if (session is not null)
            {
                await DisposeBrowserSessionAsync(session);
            }
            else
            {
                await DisposeBrowserResourcesAsync(module, editorHandle, dotNetReference);
            }

            throw;
        }
    }

    private BrowserSession GetActiveBrowserSession()
    {
        lock (_lifecycleLock)
        {
            ObjectDisposedException.ThrowIf(_disposed, this);
            return _browserSession
                ?? throw new InvalidOperationException("The Lexxy browser session is not available.");
        }
    }

    private bool IsDisposalStarted()
    {
        lock (_lifecycleLock)
        {
            return _disposed;
        }
    }

    /// <summary>Moves browser focus into the editor.</summary>
    public async ValueTask FocusAsync(CancellationToken cancellationToken = default)
    {
        await WaitUntilReadyAsync(cancellationToken);
        await _browserOperationLock.WaitAsync(cancellationToken);
        try
        {
            var session = GetActiveBrowserSession();
            await session.Module.InvokeVoidAsync(
                LexxyJsProtocol.Operation.Focus,
                cancellationToken,
                session.EditorHandle);
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            _browserOperationLock.Release();
        }
    }

    /// <summary>
    /// Pulls the current browser HTML into <see cref="Value"/>, invokes binding callbacks,
    /// and returns the normalized HTML.
    /// </summary>
    public async ValueTask<string> FlushAsync(CancellationToken cancellationToken = default)
    {
        BrowserSession? session = null;
        PreparedValue? preparedValue = null;
        try
        {
            await WaitUntilReadyAsync(cancellationToken);
            var transferLimits = new BrowserTransferLimits(
                StreamThresholdBytes,
                MaximumDocumentBytes);

            await _browserOperationLock.WaitAsync(cancellationToken);
            try
            {
                session = GetActiveBrowserSession();
                preparedValue = await ReadBrowserValueAsync(
                    session,
                    transferLimits,
                    null,
                    cancellationToken);
                await session.Module.InvokeVoidAsync(
                    LexxyJsProtocol.Operation.RetainPreparedValue,
                    cancellationToken,
                    session.EditorHandle,
                    preparedValue.Token);
            }
            finally
            {
                _browserOperationLock.Release();
            }

            var applicationResult = await ApplyCommittedValueAsync(
                preparedValue.Html,
                preparedValue.Revision,
                preparedValue.IsBlank,
                preparedValue.Sequence,
                preparedValue.DocumentGeneration,
                CommitApplicationSource.ExplicitFlush,
                cancellationToken);

            if (applicationResult == CommitApplicationResult.Rejected)
            {
                ObjectDisposedException.ThrowIf(_disposed, this);
                throw new InvalidOperationException(
                    "The Lexxy flush was superseded by a newer value or document.");
            }

            if (applicationResult == CommitApplicationResult.Applied)
            {
                await _browserOperationLock.WaitAsync(CancellationToken.None);
                try
                {
                    if (!_disposed && ReferenceEquals(session, _browserSession))
                    {
                        try
                        {
                            await session.Module.InvokeVoidAsync(
                                LexxyJsProtocol.Operation.AcknowledgePreparedValue,
                                session.EditorHandle,
                                preparedValue.Token);
                        }
                        catch
                        {
                            if (IsCommitApplicationCurrent(
                                preparedValue.Sequence,
                                preparedValue.DocumentGeneration))
                            {
                                IsDirty = true;
                            }

                            throw;
                        }
                    }
                }
                finally
                {
                    _browserOperationLock.Release();
                }
            }

            return preparedValue.Html;
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            if (session is not null && preparedValue is not null)
            {
                await ReleaseBrowserValueSnapshotAsync(session, preparedValue.Token);
            }
        }
    }

    /// <summary>Commits browser HTML to the bound value immediately.</summary>
    public async ValueTask CommitAsync(CancellationToken cancellationToken = default)
    {
        _ = await FlushAsync(cancellationToken);
    }

    /// <summary>
    /// Disposes the browser editor and interop state. Safe to call during
    /// prerendering, navigation, or a disconnected Interactive Server circuit.
    /// </summary>
    public ValueTask DisposeAsync()
    {
        lock (_lifecycleLock)
        {
            if (_disposeTask is not null)
            {
                return new ValueTask(_disposeTask);
            }

            _disposed = true;
            _lifecycleCancellation.Cancel();
            _ready.TrySetCanceled();

            var transitionTask = _browserTransitionTask;
            var publishedSession = _browserSession;
            var pendingCreation = _pendingBrowserCreation;
            _browserSession = null;
            _disposeTask = DisposeCoreAsync(
                transitionTask,
                publishedSession,
                pendingCreation);
            GC.SuppressFinalize(this);
            return new ValueTask(_disposeTask);
        }
    }

    private async Task DisposeCoreAsync(
        Task<BrowserInitialization?>? transitionTask,
        BrowserSession? publishedSession,
        PendingBrowserCreation? pendingCreation)
    {
        await Task.Yield();

        if (pendingCreation is not null)
        {
            await CancelPendingCreationAsync(pendingCreation);
        }

        if (transitionTask is not null)
        {
            try
            {
                _ = await transitionTask;
            }
            catch (Exception)
            {
                // The initialization path owns rollback of partially acquired resources.
            }
        }

        BrowserSession? lateSession;
        lock (_lifecycleLock)
        {
            lateSession = _browserSession;
            _browserSession = null;
        }

        if (publishedSession is not null)
        {
            await DisposeBrowserSessionAsync(publishedSession);
        }

        if (lateSession is not null && !ReferenceEquals(lateSession, publishedSession))
        {
            await DisposeBrowserSessionAsync(lateSession);
        }

    }

    private static async ValueTask CancelPendingCreationAsync(PendingBrowserCreation pendingCreation)
    {
        await pendingCreation.CancelAsync();
    }
}
