using Microsoft.Extensions.DependencyInjection;

#pragma warning disable BL0006 // A minimal renderer is intentional for deterministic component lifecycle tests.

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyEditorConcurrencyTests
{
    [Fact]
    public async Task EquivalentAdditionalAttributeOrderDoesNotRemountEditor()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>initial</p>",
                "document",
                additionalAttributes: new Dictionary<string, object>
                {
                    ["data-zeta"] = "last",
                    ["aria-label"] = "Editor",
                }));
        await WaitUntilAsync(() => editor.IsReady);
        var initialReconfigureCount = runtime.Module.ReconfigureCount;

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>initial</p>",
                "document",
                additionalAttributes: new Dictionary<string, object>
                {
                    ["aria-label"] = "Editor",
                    ["data-zeta"] = "last",
                }));

        Assert.Equal(initialReconfigureCount, runtime.Module.ReconfigureCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ConfigurationRemountCanonicalizationAdvancesDirtyNotification()
    {
        const string originalValue = "<blockquote>Quote</blockquote>";
        const string canonicalValue = "<p>Quote</p>";
        var changes = new List<LexxyChangeEventArgs>();
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                originalValue,
                "document",
                onChange: changes.Add));
        await WaitUntilAsync(() => editor.IsReady);
        await runtime.Module.DispatchAttachNotificationAsync();
        changes.Clear();
        var initialRevision = runtime.Module.Revision;
        var initialSequence = runtime.Module.Sequence;

        runtime.Module.CanonicalizeRemountedValue = _ => canonicalValue;
        await renderer.RenderAsync(
            componentId,
            Parameters(
                originalValue,
                "document",
                onChange: changes.Add,
                richText: false));
        await runtime.Module.DispatchChangeNotificationAsync();

        var change = Assert.Single(changes);
        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.Equal(initialRevision + 1, runtime.Module.Revision);
        Assert.Equal(initialSequence + 1, runtime.Module.Sequence);
        Assert.Equal(runtime.Module.Revision, change.Revision);
        Assert.True(change.IsDirty);
        Assert.True(editor.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task CommitCompletingDuringPreserveRemountKeepsLatestValueClean()
    {
        const string initialValue = "<p>A</p>";
        const string committedValue = "<p>B</p>";
        var boundValue = initialValue;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChanged: value => boundValue = value));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(committedValue);
        var commit = runtime.Module.CaptureBrowserCommit();
        runtime.Module.ReconfigureGate.Pause();
        var remountRender = renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChanged: value => boundValue = value,
                richText: false));
        await runtime.Module.ReconfigureGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.CompleteBrowserCommitAsync(commit)));
        var echoRender = renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChanged: value => boundValue = value,
                richText: false));
        runtime.Module.ReconfigureGate.Release();
        await Task.WhenAll(remountRender, echoRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(committedValue, runtime.Module.BrowserHtml);
        Assert.Equal(committedValue, runtime.Module.CommittedValue);
        Assert.Equal(commit.Sequence, runtime.Module.CommittedSequence);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task OlderCommitCompletingDuringPreserveRemountKeepsNewerEditDirty()
    {
        const string initialValue = "<p>A</p>";
        const string committedValue = "<p>B</p>";
        const string newerValue = "<p>C</p>";
        var boundValue = initialValue;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChanged: value => boundValue = value));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(committedValue);
        var commit = runtime.Module.CaptureBrowserCommit();
        runtime.Module.Edit(newerValue);
        runtime.Module.ReconfigureGate.Pause();
        var remountRender = renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChanged: value => boundValue = value,
                richText: false));
        await runtime.Module.ReconfigureGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.CompleteBrowserCommitAsync(commit)));
        var echoRender = renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChanged: value => boundValue = value,
                richText: false));
        runtime.Module.ReconfigureGate.Release();
        await Task.WhenAll(remountRender, echoRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(newerValue, runtime.Module.BrowserHtml);
        Assert.Equal(committedValue, runtime.Module.CommittedValue);
        Assert.Equal(commit.Sequence, runtime.Module.CommittedSequence);
        Assert.True(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task PreserveRemountKeepsUndoBackToCommittedValueClean()
    {
        const string initialValue = "<p>A</p>";
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters(initialValue, "document"));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        runtime.Module.Edit(initialValue);
        var sequence = runtime.Module.Sequence;
        Assert.False(runtime.Module.IsDirty);

        await renderer.RenderAsync(
            componentId,
            Parameters(initialValue, "document", richText: false));

        Assert.Equal(sequence, runtime.Module.Sequence);
        Assert.Equal(initialValue, runtime.Module.BrowserHtml);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task CanonicalizingPreserveRemountGivesNewerValueDistinctCommitIdentity()
    {
        const string initialValue = "<p>A</p>";
        const string preRemountValue = "<p>B</p>";
        const string canonicalValue = "<p>C</p>";
        var boundValue = initialValue;
        var firstCommitStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstCommit = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        Func<LexxyCommitEventArgs, Task> commitHandler = args =>
        {
            if (args.Value == preRemountValue)
            {
                firstCommitStarted.TrySetResult(true);
                return releaseFirstCommit.Task;
            }

            return Task.CompletedTask;
        };
        bindingHandler = async value =>
        {
            boundValue = value;
            if (value == canonicalValue)
            {
                await renderer.RenderAsync(
                    componentId,
                    Parameters(
                        value,
                        "document",
                        onValueChangedAsync: bindingHandler,
                        onCommitAsync: commitHandler,
                        richText: false));
            }
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(preRemountValue);
        var firstCommit = runtime.Module.CaptureBrowserCommit();
        var firstCommitTask = renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.CompleteBrowserCommitAsync(firstCommit));
        await firstCommitStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.CanonicalizeRemountedValue = _ => canonicalValue;
        await renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler,
                richText: false));

        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.True(runtime.Module.Sequence > firstCommit.Sequence);

        releaseFirstCommit.TrySetResult(true);
        Assert.True(await firstCommitTask.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Equal(preRemountValue, runtime.Module.CommittedValue);
        Assert.True(runtime.Module.IsDirty);

        var canonicalCommit = runtime.Module.CaptureBrowserCommit();
        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.CompleteBrowserCommitAsync(canonicalCommit)));

        Assert.Equal(canonicalValue, boundValue);
        Assert.Equal(canonicalValue, runtime.Module.CommittedValue);
        Assert.Equal(canonicalCommit.Sequence, runtime.Module.CommittedSequence);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task RefocusAndEditWhileBlurCallbackIsPendingDoesNotCommitNewValue()
    {
        const string initialValue = "<p>A</p>";
        const string blurredValue = "<p>B</p>";
        const string newerValue = "<p>C</p>";
        var receivedValues = new List<string>();
        var releaseBlur = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            receivedValues.Add(value);
            await renderer.RenderAsync(
                componentId,
                Parameters(
                    value,
                    "document",
                    onValueChangedAsync: bindingHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                initialValue,
                "document",
                onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(blurredValue);
        var staleBlur = runtime.Module.TryCommitBlurredValueAsync(releaseBlur.Task);
        runtime.Module.Focus();
        runtime.Module.Edit(newerValue);
        releaseBlur.TrySetResult(true);

        Assert.False(await staleBlur.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Empty(receivedValues);
        Assert.Equal(initialValue, runtime.Module.CommittedValue);
        Assert.True(runtime.Module.IsDirty);

        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCommitBlurredValueAsync(Task.CompletedTask)));
        Assert.Equal([newerValue], receivedValues);
        Assert.Equal(newerValue, runtime.Module.CommittedValue);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task RejectedAutomaticCommitDoesNotRetryNewerUntriggeredValue()
    {
        const string initialValue = "<p>A</p>";
        const string rejectedValue = "<p>B</p>";
        const string untriggeredValue = "<p>C</p>";
        var commitCount = 0;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                initialValue,
                "document",
                onCommit: _ =>
                {
                    commitCount += 1;
                    throw new InvalidOperationException("Reject the automatic commit.");
                }));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(rejectedValue);
        var rejectedRequest = runtime.Module.CaptureAutomaticCommitRequest();
        Assert.False(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(rejectedRequest)));
        Assert.True(runtime.Module.HasAutomaticCommitRetry);

        runtime.Module.Edit(untriggeredValue);

        Assert.False(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.RetryAutomaticCommitAsync()));
        Assert.Equal(1, commitCount);
        Assert.False(runtime.Module.HasAutomaticCommitRetry);
        Assert.Equal(initialValue, runtime.Module.CommittedValue);
        Assert.Equal(untriggeredValue, runtime.Module.BrowserHtml);
        Assert.True(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedAutomaticCommitTransfersUncertaintyToNewerBaselineValue()
    {
        const string initialValue = "<p>A</p>";
        const string failedValue = "<p>B</p>";
        var committedValues = new List<string>();
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Action<LexxyCommitEventArgs> commitHandler = args =>
        {
            committedValues.Add(args.Value);
            if (committedValues.Count == 1)
            {
                throw new InvalidOperationException("Simulate an uncertain automatic response.");
            }
        };
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(
                value,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommit: commitHandler));

        await renderer.RenderAsync(
            componentId,
            Parameters(
                initialValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommit: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(failedValue);
        var failedRequest = runtime.Module.CaptureAutomaticCommitRequest();
        Assert.False(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(failedRequest)));
        Assert.True(runtime.Module.HasAutomaticCommitRetry);
        Assert.True(runtime.Module.HasUncertainAutomaticCommit);

        runtime.Module.ExpireAutomaticCommitRetry();
        Assert.False(runtime.Module.HasAutomaticCommitRetry);

        runtime.Module.Edit(initialValue);
        Assert.True(runtime.Module.IsDirty);
        runtime.Module.Edit("<p>D</p>");
        runtime.Module.Edit(initialValue);
        Assert.True(runtime.Module.IsDirty);
        var supersedingRequest = runtime.Module.CaptureAutomaticCommitRequest();

        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(supersedingRequest)));
        Assert.Equal([failedValue, initialValue], committedValues);
        Assert.False(runtime.Module.HasAutomaticCommitRetry);
        Assert.False(runtime.Module.HasUncertainAutomaticCommit);
        Assert.Equal(initialValue, runtime.Module.CommittedValue);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task QueuedAutomaticCommitRetainsTriggerIdentityUntilItDrains()
    {
        const string initialValue = "<p>A</p>";
        const string firstValue = "<p>B</p>";
        const string queuedValue = "<p>C</p>";
        const string laterUntriggeredValue = "<p>D</p>";
        var committedValues = new List<string>();
        var firstCommitStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstCommit = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<LexxyCommitEventArgs, Task> commitHandler = async args =>
        {
            committedValues.Add(args.Value);
            if (args.Value == firstValue)
            {
                firstCommitStarted.TrySetResult(true);
                await releaseFirstCommit.Task;
            }
        };
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(
                value,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));

        await renderer.RenderAsync(
            componentId,
            Parameters(
                initialValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(firstValue);
        var firstRequest = runtime.Module.CaptureAutomaticCommitRequest();
        var firstCommit = renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(firstRequest));
        await firstCommitStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit(queuedValue);
        var queuedRequest = runtime.Module.CaptureAutomaticCommitRequest();
        var queuedCommit = runtime.Module.TryCompleteAutomaticCommitAsync(queuedRequest);
        runtime.Module.Edit(laterUntriggeredValue);
        releaseFirstCommit.TrySetResult(true);

        Assert.True(await firstCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.False(await queuedCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Equal([firstValue], committedValues);
        Assert.Equal(firstValue, runtime.Module.CommittedValue);
        Assert.Equal(laterUntriggeredValue, runtime.Module.BrowserHtml);
        Assert.True(runtime.Module.IsDirty);

        var laterTriggeredRequest = runtime.Module.CaptureAutomaticCommitRequest();
        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(laterTriggeredRequest)));
        Assert.Equal([firstValue, laterUntriggeredValue], committedValues);
        Assert.Equal(laterUntriggeredValue, runtime.Module.CommittedValue);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task AutomaticUndoToBaselineIsRetainedBehindInFlightCommit()
    {
        const string initialValue = "<p>A</p>";
        const string inFlightValue = "<p>B</p>";
        var committedValues = new List<string>();
        var firstCommitStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstCommit = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<LexxyCommitEventArgs, Task> commitHandler = async args =>
        {
            committedValues.Add(args.Value);
            if (args.Value == inFlightValue)
            {
                firstCommitStarted.TrySetResult(true);
                await releaseFirstCommit.Task;
            }
        };
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(
                value,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));

        await renderer.RenderAsync(
            componentId,
            Parameters(
                initialValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(inFlightValue);
        var inFlightRequest = runtime.Module.CaptureAutomaticCommitRequest();
        var inFlightCommit = renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(inFlightRequest));
        await firstCommitStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit(initialValue);
        Assert.True(runtime.Module.IsDirty);
        var undoTrigger = runtime.Module.CaptureAutomaticCommitRequest();
        var undoCommit = runtime.Module.TryCompleteAutomaticCommitAsync(undoTrigger);
        releaseFirstCommit.TrySetResult(true);

        Assert.True(await inFlightCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.True(await undoCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Equal([inFlightValue, initialValue], committedValues);
        Assert.Equal(initialValue, runtime.Module.CommittedValue);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task QueuedAutomaticCommitWaitsForPreserveRemountCanonicalization()
    {
        const string initialValue = "<p>A</p>";
        const string inFlightValue = "<p>B</p>";
        const string queuedValue = "<p>C</p>";
        const string canonicalValue = "<p>D</p>";
        var boundValue = initialValue;
        var richText = true;
        var committedValues = new List<string>();
        var firstCommitStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstCommit = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<LexxyCommitEventArgs, Task> commitHandler = async args =>
        {
            committedValues.Add(args.Value);
            if (args.Value == inFlightValue)
            {
                firstCommitStarted.TrySetResult(true);
                await releaseFirstCommit.Task;
            }
        };
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value =>
        {
            boundValue = value;
            return renderer.RenderAsync(
                componentId,
                Parameters(
                    boundValue,
                    "document",
                    onValueChangedAsync: bindingHandler,
                    onCommitAsync: commitHandler,
                    richText: richText));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler,
                richText: richText));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(inFlightValue);
        var firstRequest = runtime.Module.CaptureAutomaticCommitRequest();
        var firstCommit = renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(firstRequest));
        await firstCommitStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit(queuedValue);
        var queuedRequest = runtime.Module.CaptureAutomaticCommitRequest();
        var queuedCommit = runtime.Module.TryCompleteAutomaticCommitAsync(queuedRequest);
        runtime.Module.CanonicalizeRemountedValue = _ => canonicalValue;
        runtime.Module.ReconfigureGate.Pause();
        richText = false;
        var remount = renderer.RenderAsync(
            componentId,
            Parameters(
                boundValue,
                "document",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler,
                richText: richText));
        await runtime.Module.ReconfigureGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        releaseFirstCommit.TrySetResult(true);
        await Task.Yield();
        Assert.False(firstCommit.IsCompleted);
        Assert.False(queuedCommit.IsCompleted);

        runtime.Module.ReconfigureGate.Release();
        await remount.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        Assert.True(await firstCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.False(await queuedCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Equal([inFlightValue], committedValues);
        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.True(runtime.Module.IsDirty);

        var canonicalRequest = runtime.Module.CaptureAutomaticCommitRequest();
        Assert.True(await renderer.Dispatcher.InvokeAsync(
            () => runtime.Module.TryCompleteAutomaticCommitAsync(canonicalRequest)));
        Assert.Equal([inFlightValue, canonicalValue], committedValues);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DisposalDuringImportCancelsInitializationWithoutCallbacks()
    {
        var runtime = new GatedJsRuntime();
        runtime.ImportGate.Pause();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onInitialized: () => initializedCount += 1));
        await runtime.ImportGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var disposeTask = editor.DisposeAsync().AsTask();

        await Task.WhenAll(renderTask, disposeTask).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(0, runtime.Module.CreateCount);
        Assert.Equal(0, runtime.Module.AttachCount);
        Assert.Equal(0, runtime.Module.DisposeCount);
        Assert.Equal(0, initializedCount);
        Assert.False(editor.IsReady);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DisposalDuringCreateCancelsAndCleansTheAcquiredModule()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.CreateGate.Pause();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onInitialized: () => initializedCount += 1));
        await runtime.Module.CreateGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var disposeTask = editor.DisposeAsync().AsTask();

        await Task.WhenAll(renderTask, disposeTask).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(1, runtime.Module.CancelCreateCount);
        Assert.Equal(0, runtime.Module.AttachCount);
        Assert.Equal(0, runtime.Module.BridgeDisposeCount);
        Assert.Equal(0, runtime.Module.Handle.DisposeCount);
        Assert.Equal(1, runtime.Module.DisposeCount);
        Assert.Equal(0, initializedCount);
        Assert.False(editor.IsReady);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DisposalBeforeCreateResultDeliveryCancelsTheUnclaimedBrowserState()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.CreateResultGate.Pause();
        runtime.Module.CancelCreateGate.Pause();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onInitialized: () => initializedCount += 1));
        await runtime.Module.CreateResultGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.True(runtime.Module.HasUnclaimedCreation);
        var disposeTask = editor.DisposeAsync().AsTask();

        await runtime.Module.CancelCreateGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        Assert.False(disposeTask.IsCompleted);
        Assert.Equal(0, runtime.Module.DisposeCount);
        runtime.Module.CancelCreateGate.Release();

        await Task.WhenAll(renderTask, disposeTask).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(1, runtime.Module.CancelCreateCount);
        Assert.Equal(1, runtime.Module.CanceledUnclaimedCreationCount);
        Assert.Equal(0, runtime.Module.ClaimCreateCount);
        Assert.False(runtime.Module.HasUnclaimedCreation);
        Assert.Equal(0, runtime.Module.AttachCount);
        Assert.Equal(0, runtime.Module.BridgeDisposeCount);
        Assert.Equal(0, runtime.Module.Handle.DisposeCount);
        Assert.Equal(1, runtime.Module.DisposeCount);
        Assert.Equal(0, initializedCount);
        Assert.False(editor.IsReady);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DisposalDuringCreateClaimCleansTheReturnedHandle()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.ClaimCreateGate.Pause();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onInitialized: () => initializedCount += 1));
        await runtime.Module.ClaimCreateGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.False(runtime.Module.HasUnclaimedCreation);
        var disposeTask = editor.DisposeAsync().AsTask();
        await Task.WhenAll(renderTask, disposeTask).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(1, runtime.Module.ClaimCreateCount);
        Assert.Equal(1, runtime.Module.CancelCreateCount);
        Assert.Equal(0, runtime.Module.CanceledUnclaimedCreationCount);
        Assert.Equal(0, runtime.Module.AttachCount);
        Assert.Equal(1, runtime.Module.BridgeDisposeCount);
        Assert.Equal(1, runtime.Module.Handle.DisposeCount);
        Assert.Equal(1, runtime.Module.DisposeCount);
        Assert.Equal(0, initializedCount);
        Assert.False(editor.IsReady);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DisposalDuringInitialSnapshotReadCancelsAndCleansTheSession()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.ReadGate.Pause();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onInitialized: () => initializedCount += 1));
        await runtime.Module.ReadGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var disposeTask = editor.DisposeAsync().AsTask();

        await Task.WhenAll(renderTask, disposeTask).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(0, runtime.Module.AttachCount);
        Assert.Equal(1, runtime.Module.BridgeDisposeCount);
        Assert.Equal(1, runtime.Module.Handle.DisposeCount);
        Assert.Equal(1, runtime.Module.DisposeCount);
        Assert.Equal(0, initializedCount);
        Assert.False(editor.IsReady);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DisposalFromInitializationCallbackDoesNotDeadlock()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onInitializedAsync: async () => await editor.DisposeAsync()));
        await WaitUntilAsync(() => runtime.Module.DisposeCount == 1);

        Assert.Equal(1, runtime.Module.BridgeDisposeCount);
        Assert.Equal(1, runtime.Module.Handle.DisposeCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FlushUsesCapturedSnapshotAndSerializesOverlappingFlushes()
    {
        var runtime = new GatedJsRuntime();
        var committedValues = new List<string>();
        var boundValue = "<p>A</p>";
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(boundValue, onValueChanged: value =>
            {
                boundValue = value;
                committedValues.Add(value);
            }));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ReadGate.Pause();
        var firstFlush = renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));
        await runtime.Module.ReadGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit("<p>B</p>");
        var secondFlush = renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));
        Assert.Equal(2, runtime.Module.PrepareCount);

        runtime.Module.ReadGate.Release();
        var values = await Task.WhenAll(firstFlush, secondFlush).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await renderer.RenderAsync(
            componentId,
            Parameters(boundValue, onValueChanged: value => boundValue = value));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>");

        Assert.Equal(["<p>A</p>", "<p>B</p>"], values);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal(["<p>B</p>"], committedValues);
        Assert.False(runtime.Module.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

}

#pragma warning restore BL0006
