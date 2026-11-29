using Microsoft.Extensions.DependencyInjection;

#pragma warning disable BL0006 // A minimal renderer is intentional for deterministic component lifecycle tests.

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyEditorConcurrencyTests
{
    [Fact]
    public async Task UnsupportedBrowserProtocolFailsBeforeEditorCreation()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.ProtocolVersion = 1;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>"));
        await WaitUntilAsync(() => renderer.UnhandledException is not null);

        var aggregate = Assert.IsType<AggregateException>(renderer.UnhandledException);
        var exception = Assert.IsType<InvalidOperationException>(aggregate.InnerException);
        Assert.Contains("protocol 1", exception.Message, StringComparison.Ordinal);
        Assert.False(editor.IsReady);
        Assert.Equal(0, runtime.Module.CreateCount);
    }

    [Fact]
    public async Task PublicCommandsUseTheActiveBrowserSession()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.ReadableText = "Readable editor text";
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>"));
        await WaitUntilAsync(() => editor.IsReady);

        Assert.Equal("Readable editor text", await editor.ReadTextAsync(TestContext.Current.CancellationToken));
        await editor.UndoAsync(TestContext.Current.CancellationToken);
        await editor.RedoAsync(TestContext.Current.CancellationToken);

        Assert.Equal(1, runtime.Module.UndoCount);
        Assert.Equal(1, runtime.Module.RedoCount);
    }

    [Fact]
    public async Task SelectionInsertionsReachTheActiveBrowserSession()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>"));
        await WaitUntilAsync(() => editor.IsReady);

        await editor.InsertTextAsync("##OrderId##", TestContext.Current.CancellationToken);
        await editor.InsertHtmlAsync(
            "<a href=\"https://example.test/orders/1\">Order 1</a>",
            TestContext.Current.CancellationToken);

        Assert.Equal(["##OrderId##"], runtime.Module.InsertedTexts);
        Assert.Equal(
            ["<a href=\"https://example.test/orders/1\">Order 1</a>"],
            runtime.Module.InsertedHtmlFragments);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task EmptySelectionInsertionsNeverReachTheBrowser()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>"));
        await WaitUntilAsync(() => editor.IsReady);

        await editor.InsertTextAsync(string.Empty, TestContext.Current.CancellationToken);
        await editor.InsertTextAsync(null!, TestContext.Current.CancellationToken);
        await editor.InsertHtmlAsync(string.Empty, TestContext.Current.CancellationToken);
        await editor.InsertHtmlAsync(null!, TestContext.Current.CancellationToken);

        Assert.Empty(runtime.Module.InsertedTexts);
        Assert.Empty(runtime.Module.InsertedHtmlFragments);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task SelectionInsertionsAfterDisposalThrowObjectDisposed()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>"));
        await WaitUntilAsync(() => editor.IsReady);
        await editor.DisposeAsync();

        await Assert.ThrowsAsync<ObjectDisposedException>(
            async () => await editor.InsertTextAsync("token", TestContext.Current.CancellationToken));
        await Assert.ThrowsAsync<ObjectDisposedException>(
            async () => await editor.InsertHtmlAsync("<b>bold</b>", TestContext.Current.CancellationToken));

        Assert.Empty(runtime.Module.InsertedTexts);
        Assert.Empty(runtime.Module.InsertedHtmlFragments);
    }

    [Fact]
    public async Task InitializationReplaysLatestParametersWithoutEmittingStaleValue()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.CreateGate.Pause();
        var receivedValues = new List<string>();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var firstRender = renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document-a",
                value => receivedValues.Add(value),
                () => initializedCount += 1));

        await runtime.Module.CreateGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var secondRender = renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>B</p>",
                "document-b",
                value => receivedValues.Add(value),
                () => initializedCount += 1));

        Assert.False(editor.IsReady);
        runtime.Module.CreateGate.Release();
        await Task.WhenAll(firstRender, secondRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>" && initializedCount == 1);

        Assert.Equal("<p>B</p>", runtime.Module.BrowserHtml);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Empty(receivedValues);
        Assert.Equal(1, initializedCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task InitializationReplaysLatestSameKeyValueThroughAtomicUpdate()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.CreateGate.Pause();
        var receivedValues = new List<string>();
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var firstRender = renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document",
                value => receivedValues.Add(value),
                () => initializedCount += 1));
        await runtime.Module.CreateGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var secondRender = renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>B</p>",
                "document",
                value => receivedValues.Add(value),
                () => initializedCount += 1));

        runtime.Module.CreateGate.Release();
        await Task.WhenAll(firstRender, secondRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => editor.Value == "<p>B</p>" && initializedCount == 1);

        Assert.Equal(["<p>B</p>"], runtime.Module.SetValues);
        Assert.Empty(runtime.Module.ReconfigureValues);
        Assert.Empty(receivedValues);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal(1, initializedCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DotNetReferenceIsAttachedAfterInitialSnapshotRead()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.PrepareGate.Pause();
        var focusCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        var renderTask = renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", onFocus: () => focusCount += 1));
        await runtime.Module.PrepareGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(0, runtime.Module.AttachCount);
        Assert.False(editor.IsReady);

        runtime.Module.Edit("<p>typed before attach</p>");
        runtime.Module.FocusBeforeAttach();
        runtime.Module.PrepareGate.Release();
        await renderTask.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => editor.IsReady);
        await renderer.Dispatcher.InvokeAsync(runtime.Module.DispatchAttachNotificationAsync);

        Assert.Equal(1, runtime.Module.AttachCount);
        Assert.Equal(1, focusCount);
        Assert.Equal("<p>A</p>", editor.Value);
        Assert.Equal("<p>typed before attach</p>", runtime.Module.BrowserHtml);
        Assert.Equal(1, editor.Revision);
        Assert.True(editor.IsDirty);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ReconfigureReplaysNewestDocumentGeneration()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>", "document-a"));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ReconfigureGate.Pause();
        var secondRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document-b"));
        await runtime.Module.ReconfigureGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var thirdRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>C</p>", "document-c"));

        runtime.Module.ReconfigureGate.Release();
        await Task.WhenAll(secondRender, thirdRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>C</p>");

        Assert.Equal(["<p>B</p>", "<p>C</p>"], runtime.Module.ReconfigureValues);
        Assert.Equal("<p>C</p>", runtime.Module.BrowserHtml);
        Assert.Equal("<p>C</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task AtomicValueUpdateReplaysNewestSameKeyGeneration()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.SetValueAndRuntimeGate.Pause();
        var secondRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document"));
        await runtime.Module.SetValueAndRuntimeGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var thirdRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>C</p>", "document"));

        runtime.Module.SetValueAndRuntimeGate.Release();
        await Task.WhenAll(secondRender, thirdRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>C</p>");

        Assert.Equal(["<p>B</p>", "<p>C</p>"], runtime.Module.SetValues);
        Assert.Equal("<p>C</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ExternalValueAndRuntimeGenerationAreAppliedAtomically()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);
        var initialGeneration = runtime.Module.DocumentGeneration;

        runtime.Module.Edit("<p>old dirty value</p>");
        runtime.Module.SetValueAndRuntimeGate.Pause();
        var replacementRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document"));
        await runtime.Module.SetValueAndRuntimeGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal("<p>B</p>", runtime.Module.BrowserHtml);
        Assert.Equal("<p>B</p>", Assert.Single(runtime.Module.SetValues));
        Assert.True(runtime.Module.DocumentGeneration > initialGeneration);

        runtime.Module.SetValueAndRuntimeGate.Release();
        await replacementRender.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task StaleSynchronizedReadUsesItsCapturedTransferLimits()
    {
        var intermediateValue = $"<p>{new string('B', 500_000)}</p>";
        var finalValue = $"<p>{new string('C', 50_000)}</p>";
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", "document", maximumDocumentBytes: 1_000_000));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.SetValueAndRuntimeGate.Pause();
        var intermediateRender = renderer.RenderAsync(
            componentId,
            Parameters(intermediateValue, "document", maximumDocumentBytes: 1_000_000));
        await runtime.Module.SetValueAndRuntimeGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var finalRender = renderer.RenderAsync(
            componentId,
            Parameters(finalValue, "document", maximumDocumentBytes: 100_000));

        runtime.Module.SetValueAndRuntimeGate.Release();
        await Task.WhenAll(intermediateRender, finalRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == finalValue);

        Assert.Equal([intermediateValue, finalValue], runtime.Module.SetValues);
        Assert.Equal(finalValue, editor.Value);
        Assert.Null(editor.LastError);
        await WaitUntilAsync(() => runtime.Module.SnapshotCount == 0);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task SynchronizedReadDoesNotClearNewerDirtyMetadata()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.PrepareGate.Pause();
        var replacementRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document"));
        await runtime.Module.PrepareGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit("<p>new typing</p>");
        await editor.NotifyChangedAsync(
            revision: 1,
            isDirty: true,
            isBlank: false,
            canUndo: true,
            canRedo: false,
            sequence: runtime.Module.Sequence,
            documentGeneration: runtime.Module.DocumentGeneration);
        runtime.Module.PrepareGate.Release();
        await replacementRender.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(1, editor.Revision);
        Assert.True(editor.IsDirty);
        Assert.False(editor.IsBlank);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal("<p>new typing</p>", runtime.Module.BrowserHtml);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task NotificationFromPreviousDocumentGenerationIsIgnored()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>", "document-a"));
        await WaitUntilAsync(() => editor.IsReady);
        var documentAGeneration = runtime.Module.DocumentGeneration;

        runtime.Module.Edit("<p>A changed</p>");
        await editor.NotifyChangedAsync(
            revision: 1,
            isDirty: true,
            isBlank: false,
            canUndo: true,
            canRedo: false,
            sequence: 1,
            documentGeneration: documentAGeneration);

        await renderer.RenderAsync(componentId, Parameters("<p>B</p>", "document-b"));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>" && !editor.IsDirty);

        await editor.NotifyChangedAsync(
            revision: 1,
            isDirty: true,
            isBlank: false,
            canUndo: true,
            canRedo: false,
            sequence: 1,
            documentGeneration: documentAGeneration);

        Assert.False(editor.IsDirty);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DocumentTooLargeNotificationFromPreviousGenerationIsIgnored()
    {
        var errors = new List<string>();
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", "document-a", onError: errors.Add));
        await WaitUntilAsync(() => editor.IsReady);
        var documentAGeneration = runtime.Module.DocumentGeneration;

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document-b", onError: errors.Add));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>");

        await editor.NotifyDocumentTooLargeAsync(
            actualBytes: 2_000_000,
            maximumBytes: 1_000_000,
            documentGeneration: documentAGeneration);

        Assert.Empty(errors);
        Assert.Null(editor.LastError);

        await editor.NotifyDocumentTooLargeAsync(
            actualBytes: 2_000_000,
            maximumBytes: 1024 * 1024,
            documentGeneration: runtime.Module.DocumentGeneration);

        Assert.Single(errors);
        Assert.Equal(errors[0], editor.LastError);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>C</p>", "document-c", onError: errors.Add));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>C</p>");

        Assert.Null(editor.LastError);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task CommitFromPreviousDocumentGenerationIsRejected()
    {
        var runtime = new GatedJsRuntime();
        var receivedValues = new List<string>();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", "document-a", value => receivedValues.Add(value)));
        await WaitUntilAsync(() => editor.IsReady);
        var documentAGeneration = runtime.Module.DocumentGeneration;

        runtime.Module.ReconfigureGate.Pause();
        var replacementRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document-b", value => receivedValues.Add(value)));
        await runtime.Module.ReconfigureGate.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        var accepted = await editor.NotifyCommittedAsync(
            "<p>stale-a</p>",
            revision: 1,
            isBlank: false,
            sequence: 1,
            documentGeneration: documentAGeneration);

        Assert.False(accepted);
        Assert.Empty(receivedValues);
        Assert.Equal("<p>B</p>", editor.Value);

        runtime.Module.ReconfigureGate.Release();
        await replacementRender.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>");
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task OversizedCommitsFromPreviousGenerationAreRejectedBeforeValidation()
    {
        var staleValue = $"<p>{new string('A', 500_000)}</p>";
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>A</p>", "document-a", maximumDocumentBytes: 1_000_000));
        await WaitUntilAsync(() => editor.IsReady);
        var documentAGeneration = runtime.Module.DocumentGeneration;

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>B</p>", "document-b", maximumDocumentBytes: 100_000));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>B</p>");

        var inlineAccepted = await editor.NotifyCommittedAsync(
            staleValue,
            revision: 1,
            isBlank: false,
            sequence: 1,
            documentGeneration: documentAGeneration);
        var streamAccepted = await editor.NotifyCommittedFromStreamAsync(
            new FakeStreamReference(staleValue),
            revision: 1,
            isBlank: false,
            sequence: 1,
            documentGeneration: documentAGeneration);

        Assert.False(inlineAccepted);
        Assert.False(streamAccepted);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal("<p>B</p>", runtime.Module.BrowserHtml);
        Assert.Null(editor.LastError);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task BindingEchoOfAcceptedCommitKeepsBrowserDocumentGeneration()
    {
        var runtime = new GatedJsRuntime();
        var receivedValues = new List<string>();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            receivedValues.Add(value);
            await renderer.RenderAsync(
                componentId,
                Parameters(value, "document", onValueChangedAsync: bindingHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document",
                onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);
        var browserGeneration = runtime.Module.DocumentGeneration;

        runtime.Module.Edit("<p>B</p>");
        var firstAccepted = await editor.NotifyCommittedAsync(
            "<p>B</p>",
            revision: 1,
            isBlank: false,
            sequence: 1,
            documentGeneration: browserGeneration);
        runtime.Module.Edit("<p>C</p>");
        var secondAccepted = await editor.NotifyCommittedAsync(
            "<p>C</p>",
            revision: 2,
            isBlank: false,
            sequence: 2,
            documentGeneration: browserGeneration);

        Assert.True(firstAccepted);
        Assert.True(secondAccepted);
        Assert.Equal(browserGeneration, runtime.Module.DocumentGeneration);
        Assert.Equal(["<p>B</p>", "<p>C</p>"], receivedValues);
        Assert.Equal("<p>C</p>", runtime.Module.BrowserHtml);
        Assert.Equal("<p>C</p>", editor.Value);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task LaterExternalCanonicalizationFlowsBackThroughBindingOnce()
    {
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var receivedValues = new List<string>();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>initial</p>", "document", value => receivedValues.Add(value)));
        await WaitUntilAsync(() => editor.IsReady);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>safe</p><script>alert(1)</script>",
                "document",
                value => receivedValues.Add(value)));
        await WaitUntilAsync(() => receivedValues.Count == 1);

        Assert.Equal("<p>safe</p>", runtime.Module.BrowserHtml);
        Assert.Equal("<p>safe</p>", editor.Value);
        Assert.Equal(["<p>safe</p>"], receivedValues);

        await renderer.RenderAsync(
            componentId,
            Parameters("<p>safe</p>", "document", value => receivedValues.Add(value)));
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == "<p>safe</p>");

        Assert.Equal(["<p>safe</p>"], receivedValues);
        Assert.Single(runtime.Module.SetValues);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedSynchronizedReadReplaysSameValueAndCanonicalizesOnRetry()
    {
        const string rawValue = "<p>safe</p><script>alert(1)</script>";
        const string canonicalValue = "<p>safe</p>";
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var receivedValues = new List<string>();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>initial</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.FailNextRead();
        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", value => receivedValues.Add(value)));
        await WaitUntilAsync(() => renderer.UnhandledException is not null);

        Assert.Contains(
            "Transient prepared-value read failure",
            renderer.UnhandledException!.Message,
            StringComparison.Ordinal);
        renderer.ClearUnhandledException();

        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", value => receivedValues.Add(value)));
        await WaitUntilAsync(() => receivedValues.Count == 1);

        Assert.Equal([rawValue, rawValue], runtime.Module.SetValues);
        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.Equal(canonicalValue, editor.Value);
        Assert.Equal([canonicalValue], receivedValues);
        Assert.Null(editor.LastError);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FailedCanonicalCorrectionDeliveryRetriesOnSameRawRender()
    {
        const string rawValue = "<p>safe</p><script>alert(1)</script>";
        const string canonicalValue = "<p>safe</p>";
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var callbackCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Action<string> correctionHandler = value =>
        {
            Assert.Equal(canonicalValue, value);
            callbackCount += 1;
            if (callbackCount == 1)
            {
                throw new InvalidOperationException("Transient canonical correction callback failure.");
            }
        };

        await renderer.RenderAsync(componentId, Parameters("<p>initial</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", correctionHandler));
        await WaitUntilAsync(() => renderer.UnhandledException is not null);

        var callbackException = Assert.IsType<InvalidOperationException>(
            Assert.Single(Assert.IsType<AggregateException>(renderer.UnhandledException).InnerExceptions));
        Assert.Contains(
            "Transient canonical correction callback failure",
            callbackException.Message,
            StringComparison.Ordinal);
        Assert.Equal(1, callbackCount);
        Assert.True(editor.IsReady);
        renderer.ClearUnhandledException();

        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", correctionHandler));
        await WaitUntilAsync(() => callbackCount == 2);

        Assert.Equal(canonicalValue, editor.Value);
        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.Null(editor.LastError);

        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", correctionHandler));

        Assert.Equal(2, callbackCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task InitializationRecoversAfterCanonicalCorrectionDeliveryFailure()
    {
        const string rawValue = "<p>safe</p><script>alert(1)</script>";
        const string canonicalValue = "<p>safe</p>";
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var callbackCount = 0;
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Action<string> correctionHandler = value =>
        {
            Assert.Equal(canonicalValue, value);
            callbackCount += 1;
            if (callbackCount == 1)
            {
                throw new InvalidOperationException("Initial canonical correction callback failure.");
            }
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                rawValue,
                "document",
                correctionHandler,
                onInitialized: () => initializedCount += 1));
        await WaitUntilAsync(() => renderer.UnhandledException is not null);

        var callbackException = Assert.IsType<InvalidOperationException>(
            Assert.Single(Assert.IsType<AggregateException>(renderer.UnhandledException).InnerExceptions));
        Assert.Contains(
            "Initial canonical correction callback failure",
            callbackException.Message,
            StringComparison.Ordinal);
        Assert.Equal(1, callbackCount);
        Assert.Equal(0, initializedCount);
        Assert.True(editor.IsReady);
        renderer.ClearUnhandledException();

        await renderer.RenderAsync(
            componentId,
            Parameters(
                rawValue,
                "document",
                correctionHandler,
                onInitialized: () => initializedCount += 1));
        await WaitUntilAsync(() => editor.IsReady && initializedCount == 1);

        Assert.Equal(2, callbackCount);
        Assert.Equal(canonicalValue, editor.Value);
        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.Null(editor.LastError);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                rawValue,
                "document",
                correctionHandler,
                onInitialized: () => initializedCount += 1));

        Assert.Equal(2, callbackCount);
        Assert.Equal(1, initializedCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task FaultedMutationCompletionReleasesCapturedSnapshotAndReplays()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>A</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.FailNextAtomicMutationCompletion();
        await renderer.RenderAsync(componentId, Parameters("<p>B</p>", "document"));
        await WaitUntilAsync(() => renderer.UnhandledException is not null);

        Assert.Contains(
            "Transient mutation completion failure",
            renderer.UnhandledException!.Message,
            StringComparison.Ordinal);
        Assert.Equal("<p>B</p>", runtime.Module.BrowserHtml);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        renderer.ClearUnhandledException();

        await renderer.RenderAsync(componentId, Parameters("<p>B</p>", "document"));
        await WaitUntilAsync(() => editor.Value == "<p>B</p>");

        Assert.Equal(["<p>B</p>", "<p>B</p>"], runtime.Module.SetValues);
        Assert.Equal("<p>B</p>", runtime.Module.BrowserHtml);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task RawValueAfterCanonicalAcknowledgementIsReappliedAsExternalInput()
    {
        const string rawValue = "<p>safe</p><script>alert(1)</script>";
        const string canonicalValue = "<p>safe</p>";
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var correctionCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>initial</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        Func<string, Task> correctionHandler = null!;
        correctionHandler = async value =>
        {
            Assert.Equal(canonicalValue, value);
            correctionCount += 1;

            if (correctionCount == 1)
            {
                await renderer.RenderAsync(
                    componentId,
                    Parameters(canonicalValue, "document", onValueChangedAsync: correctionHandler));
                await renderer.RenderAsync(
                    componentId,
                    Parameters(rawValue, "document", onValueChangedAsync: correctionHandler));
            }
            else
            {
                await renderer.RenderAsync(componentId, Parameters(canonicalValue, "document"));
            }
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", onValueChangedAsync: correctionHandler));
        await WaitUntilAsync(() => correctionCount == 2 && runtime.Module.BrowserHtml == canonicalValue);

        Assert.Equal(canonicalValue, editor.Value);
        Assert.Equal(2, runtime.Module.SetValues.Count);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task AcceptingCanonicalCorrectionDoesNotOverwriteNewTyping()
    {
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var callbackStarted = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var callbackRelease = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(componentId, Parameters("<p>initial</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        var correctionRender = renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>safe</p><script>alert(1)</script>",
                "document",
                onValueChangedAsync: async value =>
                {
                    Assert.Equal("<p>safe</p>", value);
                    callbackStarted.TrySetResult(true);
                    await callbackRelease.Task;
                }));
        await callbackStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit("<p>new typing</p>");
        var acceptedCorrectionRender = renderer.RenderAsync(
            componentId,
            Parameters("<p>safe</p>", "document"));

        callbackRelease.TrySetResult(true);
        await Task.WhenAll(correctionRender, acceptedCorrectionRender).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => editor.IsReady);

        Assert.Equal("<p>new typing</p>", runtime.Module.BrowserHtml);
        Assert.Single(runtime.Module.SetValues);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DelayedCanonicalCorrectionCannotOverwriteNewerCommittedValue()
    {
        const string rawValue = "<p>safe</p><script>alert(1)</script>";
        const string canonicalValue = "<p>safe</p>";
        const string committedValue = "<p>newer committed typing</p>";
        var runtime = new GatedJsRuntime
        {
            Canonicalize = value => value.Replace("<script>alert(1)</script>", string.Empty, StringComparison.Ordinal),
        };
        var correctionStarted = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseCorrection = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var receivedValues = new List<string>();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            receivedValues.Add(value);
            if (value == canonicalValue)
            {
                correctionStarted.TrySetResult(true);
                await releaseCorrection.Task;
            }

            await renderer.RenderAsync(
                componentId,
                Parameters(value, "document", onValueChangedAsync: bindingHandler));
        };

        await renderer.RenderAsync(componentId, Parameters("<p>initial</p>", "document"));
        await WaitUntilAsync(() => editor.IsReady);

        var correctionRender = renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", onValueChangedAsync: bindingHandler));
        await correctionStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit(committedValue);
        var commitTask = renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                committedValue,
                revision: 1,
                isBlank: false,
                sequence: 2,
                documentGeneration: runtime.Module.DocumentGeneration));
        await renderer.Dispatcher.InvokeAsync(static () => { });

        Assert.False(commitTask.IsCompleted);

        releaseCorrection.TrySetResult(true);
        await Task.WhenAll(correctionRender, commitTask).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        await WaitUntilAsync(() => runtime.Module.BrowserHtml == committedValue);

        Assert.True(await commitTask);
        Assert.Equal([canonicalValue, committedValue], receivedValues);
        Assert.Equal(committedValue, editor.Value);
        Assert.Equal(committedValue, runtime.Module.BrowserHtml);
        Assert.Single(runtime.Module.SetValues);
        Assert.Null(renderer.UnhandledException);
    }

}

#pragma warning restore BL0006
