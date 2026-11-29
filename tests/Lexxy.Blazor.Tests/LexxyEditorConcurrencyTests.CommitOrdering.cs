using Microsoft.Extensions.DependencyInjection;

#pragma warning disable BL0006 // A minimal renderer is intentional for deterministic component lifecycle tests.

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyEditorConcurrencyTests
{
    [Fact]
    public async Task CommitCallbacksCompleteInBrowserSequenceOrder()
    {
        var runtime = new GatedJsRuntime();
        var receivedValues = new List<string>();
        var committedValues = new List<string>();
        var firstCallbackStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstCallback = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            receivedValues.Add(value);
            if (value == "<p>B</p>")
            {
                firstCallbackStarted.TrySetResult(true);
                await releaseFirstCallback.Task;
            }

            await renderer.RenderAsync(
                componentId,
                Parameters(
                    value,
                    "document",
                    onValueChangedAsync: bindingHandler,
                    onCommit: args => committedValues.Add(args.Value)));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document",
                onValueChangedAsync: bindingHandler,
                onCommit: args => committedValues.Add(args.Value)));
        await WaitUntilAsync(() => editor.IsReady);
        var documentGeneration = runtime.Module.DocumentGeneration;

        var firstCommit = renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>B</p>",
                revision: 1,
                isBlank: false,
                sequence: 1,
                documentGeneration));
        await firstCallbackStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var secondCommit = renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>C</p>",
                revision: 2,
                isBlank: false,
                sequence: 2,
                documentGeneration));
        await renderer.Dispatcher.InvokeAsync(static () => { });
        Assert.False(secondCommit.IsCompleted);

        releaseFirstCallback.TrySetResult(true);
        var accepted = await Task.WhenAll(firstCommit, secondCommit).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.All(accepted, Assert.True);
        Assert.Equal(["<p>B</p>", "<p>C</p>"], receivedValues);
        Assert.Equal(["<p>B</p>", "<p>C</p>"], committedValues);
        Assert.Equal("<p>C</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task BrowserRetryAfterLostResponseDoesNotRepeatCallbacks()
    {
        var runtime = new GatedJsRuntime();
        var receivedValues = new List<string>();
        var committedValues = new List<string>();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Action<LexxyCommitEventArgs> commitHandler = args => committedValues.Add(args.Value);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            receivedValues.Add(value);
            await renderer.RenderAsync(
                componentId,
                Parameters(
                    value,
                    "document",
                    onValueChangedAsync: bindingHandler,
                    onCommit: commitHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document",
                onValueChangedAsync: bindingHandler,
                onCommit: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);
        var documentGeneration = runtime.Module.DocumentGeneration;

        runtime.Module.Edit("<p>B</p>");
        var firstAccepted = await renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>B</p>",
                revision: 1,
                isBlank: false,
                sequence: 1,
                documentGeneration));
        var retryAccepted = await renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>B</p>",
                revision: 1,
                isBlank: false,
                sequence: 1,
                documentGeneration));

        Assert.True(firstAccepted);
        Assert.True(retryAccepted);
        Assert.Equal(["<p>B</p>"], receivedValues);
        Assert.Equal(["<p>B</p>"], committedValues);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task BrowserRetryAfterCallbackFailureRunsCallbackAgain()
    {
        var runtime = new GatedJsRuntime();
        var commitCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Action<LexxyCommitEventArgs> commitHandler = _ =>
        {
            commitCount += 1;
            if (commitCount == 1)
            {
                throw new InvalidOperationException("Transient browser commit callback failure.");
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
                "<p>A</p>",
                "document",
                onValueChangedAsync: bindingHandler,
                onCommit: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);
        var documentGeneration = runtime.Module.DocumentGeneration;

        runtime.Module.Edit("<p>B</p>");
        var firstException = await Assert.ThrowsAsync<InvalidOperationException>(
            () => renderer.Dispatcher.InvokeAsync(
                () => editor.NotifyCommittedAsync(
                    "<p>B</p>",
                    revision: 1,
                    isBlank: false,
                    sequence: 1,
                    documentGeneration)));
        var retryAccepted = await renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>B</p>",
                revision: 1,
                isBlank: false,
                sequence: 1,
                documentGeneration));

        Assert.Contains("Transient browser commit callback failure", firstException.Message, StringComparison.Ordinal);
        Assert.True(retryAccepted);
        Assert.Equal(2, commitCount);
        Assert.False(editor.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FlushThrowsWhenDocumentSwitchSupersedesItsSnapshot()
    {
        var runtime = new GatedJsRuntime();
        var receivedValues = new List<string>();
        var commitCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document-a",
                value => receivedValues.Add(value),
                onCommit: _ => commitCount += 1));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ReadGate.Pause();
        runtime.Module.ReconfigureGate.Pause();
        var flushTask = renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));
        await runtime.Module.ReadGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var replacementRender = renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>B</p>",
                "document-b",
                value => receivedValues.Add(value),
                onCommit: _ => commitCount += 1));
        await renderer.Dispatcher.InvokeAsync(static () => { });
        runtime.Module.ReadGate.Release();

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await flushTask.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Contains("superseded", exception.Message, StringComparison.OrdinalIgnoreCase);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Empty(receivedValues);
        Assert.Equal(0, commitCount);

        await runtime.Module.ReconfigureGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        runtime.Module.ReconfigureGate.Release();
        await replacementRender.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>");
        await WaitUntilAsync(() => runtime.Module.SnapshotCount == 0);

        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ValueChangedCanReenterFlushWithoutDeadlocking()
    {
        var runtime = new GatedJsRuntime();
        var callbackCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: async value =>
                {
                    Assert.Equal("<p>B</p>", value);
                    callbackCount += 1;
                    await renderer.RenderAsync(componentId, Parameters(value));
                    await editor.CommitAsync(TestContext.Current.CancellationToken);
                }));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        var value = await renderer.Dispatcher
            .InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken))
            .WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal("<p>B</p>", value);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal(1, callbackCount);
        Assert.Equal(3, runtime.Module.PrepareCount);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ReentrantFlushDoesNotAcknowledgeBeforeOuterBindingCompletes()
    {
        var runtime = new GatedJsRuntime();
        var callbackCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: async _ =>
                {
                    callbackCount += 1;
                    await editor.FlushAsync(TestContext.Current.CancellationToken);
                    throw new InvalidOperationException("Outer binding failed after the reentrant flush.");
                }));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        Assert.Contains("Outer binding failed", exception.Message, StringComparison.Ordinal);
        Assert.Equal(1, callbackCount);
        Assert.True(runtime.Module.IsDirty);
        Assert.True(editor.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task OnCommitCanReenterFlushOncePerExplicitCommit()
    {
        var runtime = new GatedJsRuntime();
        var commitCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<LexxyCommitEventArgs, Task> commitHandler = async _ =>
        {
            commitCount += 1;
            await editor.CommitAsync(TestContext.Current.CancellationToken);
        };
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(
                value,
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: bindingHandler,
                onCommitAsync: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        var firstValue = await renderer.Dispatcher
            .InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken))
            .WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        var secondValue = await renderer.Dispatcher
            .InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken))
            .WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal("<p>B</p>", firstValue);
        Assert.Equal("<p>B</p>", secondValue);
        Assert.Equal(2, commitCount);
        Assert.Equal(5, runtime.Module.PrepareCount);
        Assert.False(runtime.Module.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task SiblingFlushesFromCanonicalCallbackSerializeCommitApplications()
    {
        const string rawValue = "<p>safe</p><script>alert(1)</script>";
        const string canonicalValue = "<p>safe</p>";
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace(
                "<script>alert(1)</script>",
                string.Empty,
                StringComparison.Ordinal),
        };
        var firstCommitStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var secondCommitStarted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstCommit = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var siblingFlushesCompleted = new TaskCompletionSource<bool>(
            TaskCreationOptions.RunContinuationsAsynchronously);
        var commitCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters(
                rawValue,
                "document",
                onValueChangedAsync: async value =>
                {
                    Assert.Equal(canonicalValue, value);
                    await Task.WhenAll(
                        editor.FlushAsync(TestContext.Current.CancellationToken).AsTask(),
                        editor.FlushAsync(TestContext.Current.CancellationToken).AsTask());
                    siblingFlushesCompleted.TrySetResult(true);
                },
                onCommitAsync: async _ =>
                {
                    var commitNumber = Interlocked.Increment(ref commitCount);
                    if (commitNumber == 1)
                    {
                        firstCommitStarted.TrySetResult(true);
                        await releaseFirstCommit.Task;
                    }
                    else
                    {
                        secondCommitStarted.TrySetResult(true);
                    }
                }));

        await firstCommitStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.PrepareCount >= 3);
        try
        {
            Assert.False(secondCommitStarted.Task.IsCompleted);
        }
        finally
        {
            releaseFirstCommit.TrySetResult(true);
        }

        await secondCommitStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        // Commit callbacks run before acknowledgement and snapshot cleanup finish.
        await siblingFlushesCompleted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await renderTask.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => editor.IsReady);

        Assert.Equal(2, commitCount);
        Assert.Equal(canonicalValue, editor.Value);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task NestedBindingCallbackDoesNotDrainOuterDeferredSynchronization()
    {
        const string firstEdit = "<p>B</p>";
        const string nestedEdit = "<p>C</p>";
        var receivedValues = new List<string>();
        string? nestedFlushValue = null;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            receivedValues.Add(value);
            if (value == firstEdit)
            {
                await renderer.RenderAsync(
                    componentId,
                    Parameters(firstEdit, onValueChangedAsync: bindingHandler));
                runtime.Module.Edit(nestedEdit);
                nestedFlushValue = await editor.FlushAsync(TestContext.Current.CancellationToken);
            }
        };

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(firstEdit);
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        Assert.Contains("superseded", exception.Message, StringComparison.OrdinalIgnoreCase);
        Assert.Equal(nestedEdit, nestedFlushValue);
        Assert.Equal([firstEdit, nestedEdit], receivedValues);
        Assert.Equal(nestedEdit, editor.Value);
        Assert.Equal(nestedEdit, runtime.Module.BrowserHtml);
        Assert.False(editor.IsDirty);
        Assert.False(runtime.Module.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedValueChangedIsRetriedBeforeSnapshotAcknowledgement()
    {
        var runtime = new GatedJsRuntime();
        var callbackCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: async value =>
                {
                    callbackCount += 1;
                    if (callbackCount == 1)
                    {
                        throw new InvalidOperationException("Transient binding failure.");
                    }

                    await renderer.RenderAsync(componentId, Parameters(value));
                }));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        var firstException = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));
        Assert.Contains("Transient binding failure", firstException.Message, StringComparison.Ordinal);
        Assert.True(runtime.Module.IsDirty);
        Assert.True(editor.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);

        var value = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));

        Assert.Equal("<p>B</p>", value);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal(2, callbackCount);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedValueChangedParentRenderDoesNotReplayOldValue()
    {
        const string originalValue = "<p>A</p>";
        const string editedValue = "<p>B</p>";
        var callbackCount = 0;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            callbackCount += 1;
            if (callbackCount == 1)
            {
                await renderer.RenderAsync(
                    componentId,
                    Parameters(originalValue, onValueChangedAsync: bindingHandler));
                throw new InvalidOperationException("Transient binding failure after parent render.");
            }

            await renderer.RenderAsync(
                componentId,
                Parameters(value, onValueChangedAsync: bindingHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(originalValue, onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(editedValue);
        var firstException = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        Assert.Contains("after parent render", firstException.Message, StringComparison.Ordinal);
        Assert.Equal(editedValue, runtime.Module.BrowserHtml);
        Assert.True(runtime.Module.IsDirty);
        Assert.True(editor.IsDirty);

        var value = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));

        Assert.Equal(editedValue, value);
        Assert.Equal(editedValue, editor.Value);
        Assert.Equal(2, callbackCount);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedExplicitAcknowledgementLeavesBothSidesDirtyUntilRetry()
    {
        const string editedValue = "<p>B</p>";
        var valueChangedCount = 0;
        var commitCount = 0;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            valueChangedCount += 1;
            await renderer.RenderAsync(
                componentId,
                Parameters(
                    value,
                    onValueChangedAsync: bindingHandler,
                    onCommit: _ => commitCount += 1));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: bindingHandler,
                onCommit: _ => commitCount += 1));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(editedValue);
        runtime.Module.FailNextAcknowledgement();
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        Assert.Contains("acknowledgement failure", exception.Message, StringComparison.Ordinal);
        Assert.Equal(editedValue, editor.Value);
        Assert.True(editor.IsDirty);
        Assert.True(runtime.Module.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);

        await renderer.Dispatcher.InvokeAsync(runtime.Module.DispatchChangeNotificationAsync);
        Assert.True(editor.IsDirty);

        var value = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));

        Assert.Equal(editedValue, value);
        Assert.Equal(1, valueChangedCount);
        Assert.Equal(2, commitCount);
        Assert.False(editor.IsDirty);
        Assert.False(runtime.Module.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedAcknowledgementDoesNotAdmitAnOlderCommitSequence()
    {
        const string editedValue = "<p>B</p>";
        var receivedValues = new List<string>();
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
                Parameters(value, onValueChangedAsync: bindingHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(editedValue);
        runtime.Module.FailNextAcknowledgement();
        await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        var accepted = await editor.NotifyCommittedAsync(
            "<p>stale</p>",
            revision: 0,
            isBlank: false,
            sequence: 0,
            documentGeneration: runtime.Module.DocumentGeneration);

        Assert.False(accepted);
        Assert.Equal(editedValue, editor.Value);
        Assert.Equal([editedValue], receivedValues);
        Assert.True(editor.IsDirty);
        Assert.True(runtime.Module.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task CommitWithoutBindingEchoRemainsDesiredUntilLaterExternalValue()
    {
        const string initialValue = "<p>A</p>";
        const string editedValue = "<p>B</p>";
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters(initialValue));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit(editedValue);
        var flushedValue = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));

        Assert.Equal(editedValue, flushedValue);
        Assert.Equal(editedValue, editor.Value);
        Assert.Equal(editedValue, runtime.Module.BrowserHtml);
        Assert.False(editor.IsDirty);
        Assert.False(runtime.Module.IsDirty);

        await renderer.RenderAsync(componentId, Parameters(initialValue));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == initialValue);

        Assert.Equal(initialValue, editor.Value);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedOnCommitLeavesEditorDirtyUntilRetrySucceeds()
    {
        var runtime = new GatedJsRuntime();
        var commitCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Action<LexxyCommitEventArgs> commitHandler = _ =>
        {
            commitCount += 1;
            if (commitCount == 1)
            {
                throw new InvalidOperationException("Transient commit callback failure.");
            }
        };
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(
                value,
                onValueChangedAsync: bindingHandler,
                onCommit: commitHandler));

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: bindingHandler,
                onCommit: commitHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        var firstException = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        Assert.Contains("Transient commit callback failure", firstException.Message, StringComparison.Ordinal);
        Assert.True(runtime.Module.IsDirty);
        Assert.True(editor.IsDirty);
        Assert.Equal("<p>B</p>", editor.Value);

        var value = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));

        Assert.Equal("<p>B</p>", value);
        Assert.Equal(2, commitCount);
        Assert.False(runtime.Module.IsDirty);
        Assert.False(editor.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task StreamedFlushRetainsSnapshotWhileBrowserValueChanges()
    {
        var initialValue = $"<p>{new string('A', 17_000)}</p>";
        var editedValue = $"<p>{new string('B', 17_000)}</p>";
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters(initialValue));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ReadGate.Pause();
        var flushTask = renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));
        await runtime.Module.ReadGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit(editedValue);
        runtime.Module.ReadGate.Release();
        var flushedValue = await flushTask.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(initialValue, flushedValue);
        Assert.Equal(editedValue, runtime.Module.BrowserHtml);
        Assert.True(runtime.Module.IsDirty);
        Assert.Equal(2, runtime.Module.StreamReadCount);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task BrowserCanRequireStreamingBelowRawByteThreshold()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(value, onValueChangedAsync: bindingHandler));
        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ForceStreaming = true;
        runtime.Module.Edit("<p>quote-rich-small-value</p>");
        var value = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken));

        Assert.Equal("<p>quote-rich-small-value</p>", value);
        Assert.Equal(1, runtime.Module.StreamReadCount);
        Assert.False(runtime.Module.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task StaleSynchronizedReadCannotReplayCommittedValueOverNewerTyping()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = value => renderer.RenderAsync(
            componentId,
            Parameters(value, "document", onValueChangedAsync: bindingHandler));

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", "document", onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ReadGate.Pause();
        var replacementRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document", onValueChangedAsync: bindingHandler));
        await runtime.Module.ReadGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit("<p>C</p>");
        var committed = await renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>C</p>",
                runtime.Module.Revision,
                isBlank: false,
                runtime.Module.Sequence,
                runtime.Module.DocumentGeneration));
        Assert.True(committed);

        runtime.Module.Edit("<p>D</p>");
        await renderer.Dispatcher.InvokeAsync(runtime.Module.DispatchChangeNotificationAsync);
        runtime.Module.ReadGate.Release();
        await replacementRender.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.SnapshotCount == 0);

        Assert.Equal("<p>D</p>", runtime.Module.BrowserHtml);
        Assert.Equal("<p>C</p>", editor.Value);
        Assert.True(editor.IsDirty);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

}

#pragma warning restore BL0006
