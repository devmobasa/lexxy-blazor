using System.Globalization;
using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    internal async Task NotifyChangedAsync(
        long revision,
        bool isDirty,
        bool isBlank,
        bool canUndo,
        bool canRedo,
        long sequence,
        long documentGeneration)
    {
        var desiredDocument = _desiredDocument;
        if (_disposed
            || desiredDocument is null
            || desiredDocument.Generation != documentGeneration
            || sequence < _lastObservedBrowserSequence
            || sequence < _committedBrowserSequence
            || (isDirty && sequence == _committedBrowserSequence))
        {
            return;
        }

        _lastObservedBrowserSequence = sequence;
        Revision = revision;
        IsDirty = isDirty;
        IsBlank = isBlank;
        CanUndo = canUndo;
        CanRedo = canRedo;

        await OnChange.InvokeAsync(new LexxyChangeEventArgs(revision, isDirty, isBlank, canUndo, canRedo));
        await RequestRenderAsync();
    }

    internal async Task<bool> NotifyCommittedAsync(
        string html,
        long revision,
        bool isBlank,
        long sequence,
        long documentGeneration)
    {
        if (_disposed || _desiredDocument?.Generation != documentGeneration)
        {
            return false;
        }

        EnsureWithinMaximumSize(html);
        var applicationResult = await ApplyCommittedValueAsync(
            html,
            revision,
            isBlank,
            sequence,
            documentGeneration,
            CommitApplicationSource.BrowserNotification,
            CancellationToken.None);
        return applicationResult == CommitApplicationResult.Applied;
    }

    internal async Task<bool> NotifyCommittedFromStreamAsync(
        IJSStreamReference streamReference,
        long revision,
        bool isBlank,
        long sequence,
        long documentGeneration)
    {
        ArgumentNullException.ThrowIfNull(streamReference);
        await using (streamReference)
        {
            if (_disposed || _desiredDocument?.Generation != documentGeneration)
            {
                return false;
            }

            var maximumDocumentBytes = MaximumDocumentBytes;
            var html = await ReadStreamAsync(
                streamReference,
                maximumDocumentBytes,
                CancellationToken.None);
            if (!_disposed)
            {
                var applicationResult = await ApplyCommittedValueAsync(
                    html,
                    revision,
                    isBlank,
                    sequence,
                    documentGeneration,
                    CommitApplicationSource.BrowserNotification,
                    CancellationToken.None);
                return applicationResult == CommitApplicationResult.Applied;
            }

            return false;
        }
    }

    internal async Task NotifyFocusAsync()
    {
        if (!_disposed)
        {
            await OnFocus.InvokeAsync();
        }
    }

    internal async Task NotifyBlurAsync()
    {
        if (!_disposed)
        {
            await OnBlur.InvokeAsync();
        }
    }

    internal async Task NotifyDocumentTooLargeAsync(
        long actualBytes,
        long maximumBytes,
        long documentGeneration)
    {
        if (_disposed || _desiredDocument?.Generation != documentGeneration)
        {
            return;
        }

        if (maximumBytes != MaximumDocumentBytes || actualBytes <= MaximumDocumentBytes)
        {
            return;
        }

        LastError = string.Create(
            CultureInfo.InvariantCulture,
            $"The editor document is {actualBytes} UTF-8 bytes; the configured maximum is {maximumBytes} bytes.");
        await OnError.InvokeAsync(LastError);
        await RequestRenderAsync();
    }

    internal async Task NotifyErrorAsync(string message, long documentGeneration)
    {
        if (_disposed || _desiredDocument?.Generation != documentGeneration)
        {
            return;
        }

        LastError = message;
        await OnError.InvokeAsync(message);
        await RequestRenderAsync();
    }


    private async Task<CommitApplicationResult> ApplyCommittedValueAsync(
        string html,
        long revision,
        bool isBlank,
        long sequence,
        long documentGeneration,
        CommitApplicationSource source,
        CancellationToken cancellationToken)
    {
        var inheritedApplicationLease = _commitApplicationScope.Value;
        var applicationLease = await AcquireCommitApplicationLeaseAsync(
            inheritedApplicationLease,
            cancellationToken);
        _commitApplicationScope.Value = applicationLease;

        try
        {
            cancellationToken.ThrowIfCancellationRequested();
            return await ApplyCommittedValueCoreAsync(
                html,
                revision,
                isBlank,
                sequence,
                documentGeneration,
                source);
        }
        finally
        {
            _commitApplicationScope.Value = inheritedApplicationLease;
            await ReleaseCommitApplicationLeaseAsync(applicationLease);
        }
    }

    private async ValueTask<CommitApplicationLease> AcquireCommitApplicationLeaseAsync(
        CommitApplicationLease? inheritedApplicationLease,
        CancellationToken cancellationToken)
    {
        if (inheritedApplicationLease is not null
            && await inheritedApplicationLease.TryEnterChildAsync(cancellationToken))
        {
            return new CommitApplicationLease(inheritedApplicationLease);
        }

        await _commitApplicationLock.WaitAsync(cancellationToken);
        return new CommitApplicationLease(childOwner: null);
    }

    private async ValueTask ReleaseCommitApplicationLeaseAsync(
        CommitApplicationLease applicationLease)
    {
        await applicationLease.StopAcceptingChildrenAndWaitAsync();
        applicationLease.Dispose();
        if (applicationLease.ChildOwner is { } childOwner)
        {
            childOwner.ExitChild();
        }
        else
        {
            _commitApplicationLock.Release();
        }
    }

    private async Task<CommitApplicationResult> ApplyCommittedValueCoreAsync(
        string html,
        long revision,
        bool isBlank,
        long sequence,
        long documentGeneration,
        CommitApplicationSource source)
    {
        var desiredDocument = _desiredDocument;
        var synchronizationGenerationBeforeCallbacks = _synchronizationGeneration;
        if (_disposed
            || sequence < _committedBrowserSequence
            || desiredDocument is null
            || desiredDocument.Generation != documentGeneration)
        {
            return CommitApplicationResult.Rejected;
        }

        var normalizedValue = isBlank ? string.Empty : LexxyHtml.NormalizeBlank(html);
        EnsureWithinMaximumSize(normalizedValue);
        var application = new CommitApplicationIdentity(
            sequence,
            documentGeneration,
            normalizedValue,
            revision,
            isBlank);
        var inheritedAttempt = _activeCommitApplicationScope.Value;
        if (inheritedAttempt is { IsActive: true }
            && inheritedAttempt.Application.HasSameKey(application))
        {
            return inheritedAttempt.Application == application
                ? CommitApplicationResult.ReentrantDuplicate
                : CommitApplicationResult.Rejected;
        }

        if (_successfulCommitApplication is { } successfulApplication
            && successfulApplication.HasSameKey(application))
        {
            if (successfulApplication != application)
            {
                return CommitApplicationResult.Rejected;
            }

            if (source == CommitApplicationSource.BrowserNotification)
            {
                return CommitApplicationResult.Applied;
            }
        }

        var attempt = new CommitApplicationAttempt(application);
        _activeCommitApplicationScope.Value = attempt;
        var previousCommittedBrowserSequence = _committedBrowserSequence;
        var previousBrowserValue = _browserValue;
        var previousAppliedDocument = _appliedDocument;
        var previousCanonicalCorrection = _canonicalCorrection;
        try
        {
            _committedBrowserSequence = sequence;
            _browserValue = normalizedValue;
            var preservesOutstandingCorrection = _canonicalCorrection is
            {
                DeliveryInProgress: true,
            } correction
                && correction.SourceGeneration == desiredDocument.Generation
                && string.Equals(
                    correction.CanonicalValue,
                    normalizedValue,
                    StringComparison.Ordinal);
            if (!preservesOutstandingCorrection)
            {
                _canonicalCorrection = null;
            }

            _appliedDocument = new DocumentParameterState(
                desiredDocument.Generation,
                normalizedValue,
                desiredDocument.DocumentKey,
                normalizedValue,
                RequiresCanonicalCorrection: false);
            var hasNewerBrowserRevision = Revision > revision;
            Revision = Math.Max(Revision, revision);
            IsBlank = hasNewerBrowserRevision ? IsBlank : isBlank;
            IsDirty = hasNewerBrowserRevision;
            LastError = null;

            var previousValue = Value;
            if (!string.Equals(previousValue, normalizedValue, StringComparison.Ordinal))
            {
                Value = normalizedValue;
                Exception? bindingException = null;
                _bindingCallbackDepth += 1;
                try
                {
                    await ValueChanged.InvokeAsync(normalizedValue);
                }
                catch (Exception exception)
                {
                    bindingException = exception;
                    if (IsCommitApplicationCurrent(sequence, documentGeneration))
                    {
                        if (string.Equals(Value, normalizedValue, StringComparison.Ordinal))
                        {
                            Value = previousValue;
                        }

                        _committedBrowserSequence = previousCommittedBrowserSequence;
                        _browserValue = previousBrowserValue;
                        _appliedDocument = previousAppliedDocument;
                        _canonicalCorrection = previousCanonicalCorrection;
                        IsDirty = true;
                    }
                    else
                    {
                        MarkCommitApplicationFailed(sequence, documentGeneration);
                    }

                    throw;
                }
                finally
                {
                    _bindingCallbackDepth -= 1;
                    if (_bindingCallbackDepth == 0 && _bindingSynchronizationDeferred)
                    {
                        _bindingSynchronizationDeferred = false;
                        if (bindingException is null)
                        {
                            await RequestRenderAsync();
                        }
                        else
                        {
                            try
                            {
                                await RequestRenderAsync();
                            }
                            catch
                            {
                                // Preserve the binding callback's original exception.
                            }
                        }
                    }
                }
            }

            if (!IsCommitApplicationCurrent(sequence, documentGeneration))
            {
                return CommitApplicationResult.Rejected;
            }

            try
            {
                await OnCommit.InvokeAsync(new LexxyCommitEventArgs(normalizedValue, revision, isBlank));
            }
            catch
            {
                MarkCommitApplicationFailed(sequence, documentGeneration);
                throw;
            }

            if (!IsCommitApplicationCurrent(sequence, documentGeneration))
            {
                return CommitApplicationResult.Rejected;
            }

            if (_synchronizationGeneration == synchronizationGenerationBeforeCallbacks
                && _canonicalCorrection is null
                && _appliedDocument is { } appliedDocument
                && _desiredDocument?.Generation == appliedDocument.Generation)
            {
                // Keep a successfully committed value authoritative for the
                // component's own render. A later parameter render still
                // becomes external input through OnParametersSet.
                _desiredDocument = appliedDocument;
            }

            _successfulCommitApplication = application;
            await RequestRenderAsync();
            return IsCommitApplicationCurrent(sequence, documentGeneration)
                ? CommitApplicationResult.Applied
                : CommitApplicationResult.Rejected;
        }
        finally
        {
            attempt.Deactivate();
            _activeCommitApplicationScope.Value = inheritedAttempt;
        }
    }

    private void MarkCommitApplicationFailed(long sequence, long documentGeneration)
    {
        if (IsCommitApplicationCurrent(sequence, documentGeneration))
        {
            IsDirty = true;
        }
    }

    private bool IsCommitApplicationCurrent(long sequence, long documentGeneration) =>
        !_disposed
        && _committedBrowserSequence == sequence
        && _desiredDocument?.Generation == documentGeneration
        && _appliedDocument?.Generation == documentGeneration;
}
