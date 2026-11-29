using System.Text.Json;
using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    /// <inheritdoc/>
    protected override void OnParametersSet()
    {
        TrackEmbedProvider();
        TrackPromptProvider();
        ValidateParameters();

        var normalizedValue = LexxyHtml.NormalizeBlank(Value);
        var requiresCanonicalCorrection = !string.Equals(
            Value,
            normalizedValue,
            StringComparison.Ordinal);
        EnsureWithinMaximumSize(normalizedValue);

        _synchronizationGeneration += 1;
        if (_desiredDocument is null
            || !string.Equals(_desiredDocument.Value, normalizedValue, StringComparison.Ordinal)
            || !string.Equals(_desiredDocument.SourceValue, Value, StringComparison.Ordinal)
            || _desiredDocument.RequiresCanonicalCorrection != requiresCanonicalCorrection
            || !string.Equals(_desiredDocument.DocumentKey, DocumentKey, StringComparison.Ordinal))
        {
            var previousDocumentGeneration = _desiredDocument?.Generation;
            var acknowledgesAppliedBrowserValue = _desiredDocument is { } desiredDocument
                && _appliedDocument is { } appliedDocument
                && _canonicalCorrection is null
                && !requiresCanonicalCorrection
                && appliedDocument.Generation == desiredDocument.Generation
                && string.Equals(appliedDocument.Value, normalizedValue, StringComparison.Ordinal)
                && string.Equals(_browserValue, appliedDocument.Value, StringComparison.Ordinal)
                && string.Equals(appliedDocument.DocumentKey, DocumentKey, StringComparison.Ordinal);
            var acknowledgesCanonicalCorrection = _desiredDocument is { } correctionDocument
                && _canonicalCorrection is { } correction
                && !requiresCanonicalCorrection
                && correction.SourceGeneration == correctionDocument.Generation
                && string.Equals(correction.CanonicalValue, normalizedValue, StringComparison.Ordinal)
                && string.Equals(correction.DocumentKey, DocumentKey, StringComparison.Ordinal);

            if (acknowledgesCanonicalCorrection)
            {
                _appliedDocument = new DocumentParameterState(
                    _desiredDocument!.Generation,
                    normalizedValue,
                    DocumentKey,
                    normalizedValue,
                    RequiresCanonicalCorrection: false);
                _canonicalCorrection = null;
            }
            else if (!acknowledgesAppliedBrowserValue)
            {
                _canonicalCorrection = null;
            }

            _desiredDocument = acknowledgesAppliedBrowserValue || acknowledgesCanonicalCorrection
                ? new DocumentParameterState(
                    _desiredDocument!.Generation,
                    normalizedValue,
                    DocumentKey,
                    Value,
                    requiresCanonicalCorrection)
                : new DocumentParameterState(
                    ++_nextDocumentGeneration,
                    normalizedValue,
                    DocumentKey,
                    Value,
                    requiresCanonicalCorrection);
            if (previousDocumentGeneration != _desiredDocument.Generation)
            {
                CancelActiveEmbedRequest();
            }
        }

        if (_renderInteropInProgress)
        {
            _renderInteropPending = true;
        }
    }

    /// <inheritdoc/>
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (_disposed)
        {
            return;
        }

        if (_renderInteropInProgress)
        {
            _renderInteropPending = true;
            return;
        }

        _renderInteropInProgress = true;
        try
        {
            do
            {
                _renderInteropPending = false;
                var synchronizedGeneration = await SynchronizeBrowserAsync();
                if (synchronizedGeneration != _synchronizationGeneration)
                {
                    _renderInteropPending = true;
                }
            }
            while (_renderInteropPending && !_disposed);
        }
        catch (Exception) when (_disposed)
        {
            _ready.TrySetCanceled();
        }
        catch (Exception exception)
        {
            LastError = exception.Message;
            if (ReferenceEquals(_canonicalCorrectionDeliveryException, exception))
            {
                _canonicalCorrectionDeliveryException = null;
            }
            else
            {
                _ready.TrySetException(exception);
            }

            throw;
        }
        finally
        {
            _renderInteropInProgress = false;
        }
    }

    private async Task<long> SynchronizeBrowserAsync()
    {
        var input = CreateSynchronizationInput();

        if (!_initialized)
        {
            var initialization = await GetOrCreateBrowserInitializationAsync(input);
            if (initialization is null || _disposed)
            {
                return input.SynchronizationGeneration;
            }

            _configurationSignature = input.ConfigurationSignature;
            _runtimeSignature = input.RuntimeSignature;
            _initialized = true;
            _ready.TrySetResult(true);

            await ApplySynchronizedValueAsync(initialization.Value, input.Document);
            await CompleteInitializationIfCurrentAsync(input.SynchronizationGeneration);

            return input.SynchronizationGeneration;
        }

        BrowserSession? session;
        lock (_lifecycleLock)
        {
            session = _browserSession;
        }

        if (session is null || _disposed)
        {
            return input.SynchronizationGeneration;
        }

        if (_bindingCallbackDepth > 0)
        {
            _bindingSynchronizationDeferred = true;
            return input.SynchronizationGeneration;
        }

        PreparedValue? synchronizedValue = null;
        string? synchronizedSnapshotToken = null;
        await _browserOperationLock.WaitAsync();
        try
        {
            if (_disposed || !ReferenceEquals(session, _browserSession))
            {
                return input.SynchronizationGeneration;
            }

            var documentChanged = _appliedDocument is null
                || !string.Equals(
                    _appliedDocument.DocumentKey,
                    input.Document.DocumentKey,
                    StringComparison.Ordinal);
            var externalValueChanged = _appliedDocument is null
                || _appliedDocument.Generation != input.Document.Generation
                || !string.Equals(_appliedDocument.Value, input.Document.Value, StringComparison.Ordinal);

            if (!documentChanged
                && externalValueChanged
                && _canonicalCorrection is { } correction
                && correction.SourceGeneration == _appliedDocument?.Generation
                && string.Equals(
                    correction.DocumentKey,
                    input.Document.DocumentKey,
                    StringComparison.Ordinal)
                && string.Equals(
                    correction.CanonicalValue,
                    input.Document.Value,
                    StringComparison.Ordinal))
            {
                _appliedDocument = input.Document;
                _canonicalCorrection = null;
                externalValueChanged = false;
            }
            else if (!documentChanged
                && externalValueChanged
                && _canonicalCorrection is { } outstandingCorrection
                && outstandingCorrection.SourceGeneration == input.Document.Generation
                && string.Equals(
                    outstandingCorrection.DocumentKey,
                    input.Document.DocumentKey,
                    StringComparison.Ordinal)
                && string.Equals(
                    outstandingCorrection.SourceValue,
                    input.Document.SourceValue,
                    StringComparison.Ordinal)
                && string.Equals(
                    outstandingCorrection.CanonicalValue,
                    _appliedDocument?.Value,
                    StringComparison.Ordinal)
                && string.Equals(
                    outstandingCorrection.CanonicalValue,
                    _browserValue,
                    StringComparison.Ordinal))
            {
                externalValueChanged = false;
            }
            var configurationChanged = !string.Equals(
                _configurationSignature,
                input.ConfigurationSignature,
                StringComparison.Ordinal);

            if (configurationChanged || documentChanged)
            {
                var replacementValue = documentChanged || externalValueChanged
                    ? input.Document.Value
                    : null;
                synchronizedSnapshotToken = replacementValue is null
                    ? null
                    : Guid.NewGuid().ToString("N");

                await session.Module.InvokeVoidAsync(
                    LexxyJsProtocol.Operation.Reconfigure,
                    session.EditorHandle,
                    input.Options,
                    replacementValue,
                    synchronizedSnapshotToken);

                if (_disposed)
                {
                    return input.SynchronizationGeneration;
                }

                _configurationSignature = input.ConfigurationSignature;
                _runtimeSignature = input.RuntimeSignature;

                if (replacementValue is not null)
                {
                    synchronizedValue = await ReadBrowserValueAsync(
                        session,
                        BrowserTransferLimits.From(input.Options.Runtime),
                        synchronizedSnapshotToken,
                        CancellationToken.None);
                }
            }
            else
            {
                var runtimeChanged = !string.Equals(
                    _runtimeSignature,
                    input.RuntimeSignature,
                    StringComparison.Ordinal);

                if (externalValueChanged && runtimeChanged)
                {
                    synchronizedSnapshotToken = Guid.NewGuid().ToString("N");
                    await session.Module.InvokeVoidAsync(
                        LexxyJsProtocol.Operation.SetValueAndUpdateRuntime,
                        session.EditorHandle,
                        input.Document.Value,
                        input.Options.Runtime,
                        synchronizedSnapshotToken);

                    if (_disposed)
                    {
                        return input.SynchronizationGeneration;
                    }

                    _runtimeSignature = input.RuntimeSignature;
                }
                else
                {
                    if (externalValueChanged)
                    {
                        synchronizedSnapshotToken = Guid.NewGuid().ToString("N");
                        await session.Module.InvokeVoidAsync(
                            LexxyJsProtocol.Operation.SetValue,
                            session.EditorHandle,
                            input.Document.Value,
                            synchronizedSnapshotToken);

                        if (_disposed)
                        {
                            return input.SynchronizationGeneration;
                        }

                    }

                    if (runtimeChanged)
                    {
                        await session.Module.InvokeVoidAsync(
                            LexxyJsProtocol.Operation.UpdateRuntime,
                            session.EditorHandle,
                            input.Options.Runtime);

                        if (_disposed)
                        {
                            return input.SynchronizationGeneration;
                        }

                        _runtimeSignature = input.RuntimeSignature;
                    }
                }

                if (externalValueChanged)
                {
                    synchronizedValue = await ReadBrowserValueAsync(
                        session,
                        BrowserTransferLimits.From(input.Options.Runtime),
                        synchronizedSnapshotToken,
                        CancellationToken.None);
                }
            }
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            try
            {
                if (synchronizedSnapshotToken is not null)
                {
                    await ReleaseBrowserValueSnapshotAsync(session, synchronizedSnapshotToken);
                }
            }
            finally
            {
                _browserOperationLock.Release();
            }
        }

        if (synchronizedValue is not null && !_disposed)
        {
            await ApplySynchronizedValueAsync(synchronizedValue, input.Document);
        }

        if (await DeliverPendingCanonicalCorrectionAsync(input.Document))
        {
            await RequestRenderAsync();
        }

        await CompleteInitializationIfCurrentAsync(input.SynchronizationGeneration);

        return input.SynchronizationGeneration;
    }

    private async Task CompleteInitializationIfCurrentAsync(long synchronizationGeneration)
    {
        if (_disposed
            || synchronizationGeneration != _synchronizationGeneration
            || _initializationCallbackDelivered)
        {
            return;
        }

        _ready.TrySetResult(true);
        _initializationCallbackDelivered = true;
        await OnEditorInitialized.InvokeAsync();
    }

    private BrowserSynchronizationInput CreateSynchronizationInput()
    {
        var document = _desiredDocument
            ?? throw new InvalidOperationException("Editor parameters have not been initialized.");
        var options = CreateBrowserOptions(document);

        return new BrowserSynchronizationInput(
            _synchronizationGeneration,
            document,
            options,
            JsonSerializer.Serialize(options.Configuration),
            JsonSerializer.Serialize(options.Runtime));
    }

    private async Task<BrowserInitialization?> GetOrCreateBrowserInitializationAsync(
        BrowserSynchronizationInput input)
    {
        Task<BrowserInitialization?> transitionTask;
        lock (_lifecycleLock)
        {
            if (_disposed)
            {
                return null;
            }

            transitionTask = _browserTransitionTask
                ??= AcquireAndPublishBrowserSessionAsync(input.Options);
        }

        try
        {
            return await transitionTask;
        }
        finally
        {
            lock (_lifecycleLock)
            {
                if (ReferenceEquals(_browserTransitionTask, transitionTask))
                {
                    _browserTransitionTask = null;
                }
            }
        }
    }
}
