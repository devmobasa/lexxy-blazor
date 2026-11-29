using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.DependencyInjection;

#pragma warning disable BL0006 // A minimal renderer is intentional for deterministic component lifecycle tests.

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyEditorConcurrencyTests
{
    [Fact]
    public async Task ExplicitUnfurlUsesHostDiscoveryAndBrowserInsertion()
    {
        var runtime = new GatedJsRuntime();
        var provider = new RecordingEmbedProvider();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>link</p>",
                [nameof(LexxyEditor.EmbedProvider)] = provider,
            }));
        await WaitUntilAsync(() => editor.IsReady);

        var inserted = await editor.UnfurlLinkAsync(
            "https://example.test/articles/1",
            TestContext.Current.CancellationToken);

        Assert.True(inserted);
        Assert.Equal(new Uri("https://example.test/articles/1"), provider.Candidate);
        Assert.Equal(1, runtime.Module.InsertEmbedCount);
    }

    [Fact]
    public async Task ExplicitUnfurlRejectsNonHttpCandidatesBeforeHostDiscovery()
    {
        var provider = new RecordingEmbedProvider();
        var editor = CreateEditor(new GatedJsRuntime());
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>link</p>",
                [nameof(LexxyEditor.EmbedProvider)] = provider,
            }));

        await Assert.ThrowsAsync<ArgumentException>(
            async () => await editor.UnfurlLinkAsync(
                "file:///etc/passwd",
                TestContext.Current.CancellationToken));

        Assert.Null(provider.Candidate);
    }

    [Fact]
    public async Task InvalidatedPromptQueryCancelsTheActiveProviderRequest()
    {
        var provider = new BlockingPromptProvider();
        var editor = CreateEditor(new GatedJsRuntime());
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>prompt</p>",
                [nameof(LexxyEditor.Prompts)] = new[]
                {
                    new LexxyPromptDefinition("people", "@")
                    {
                        SourceMode = LexxyPromptSourceMode.Remote,
                        MinimumQueryLength = 2,
                    },
                },
                [nameof(LexxyEditor.PromptProvider)] = provider,
            }));
        await WaitUntilAsync(() => editor.IsReady);

        var query = editor.QueryPromptAsync("people", "al", "source", 1, 1);
        await provider.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        editor.CancelPromptQuery("people", "source", 2);

        await provider.Cancelled.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        Assert.Empty(await query);
    }

    [Fact]
    public async Task ReplacingPromptProviderCancelsAndRejectsThePreviousProvidersResult()
    {
        var previousProvider = new BlockingPromptProvider();
        var replacementProvider = new BlockingPromptProvider();
        var editor = CreateEditor(new GatedJsRuntime());
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                SourceMode = LexxyPromptSourceMode.Remote,
                MinimumQueryLength = 2,
            },
        };
        await renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>prompt</p>",
                [nameof(LexxyEditor.Prompts)] = prompts,
                [nameof(LexxyEditor.PromptProvider)] = previousProvider,
            }));
        await WaitUntilAsync(() => editor.IsReady);

        var query = editor.QueryPromptAsync("people", "al", "source", 1, 1);
        await previousProvider.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        await renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>prompt</p>",
                [nameof(LexxyEditor.Prompts)] = prompts,
                [nameof(LexxyEditor.PromptProvider)] = replacementProvider,
            }));

        await previousProvider.Cancelled.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        Assert.Empty(await query);
    }

    [Fact]
    public async Task ReplacingPromptProviderWhileResultsAreEnumeratedRejectsThePreviousProvidersResult()
    {
        using var previousProvider = new EnumerationBlockingPromptProvider();
        var replacementProvider = new BlockingPromptProvider();
        var editor = CreateEditor(new GatedJsRuntime());
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                SourceMode = LexxyPromptSourceMode.Remote,
                MinimumQueryLength = 2,
            },
        };
        await renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>prompt</p>",
                [nameof(LexxyEditor.Prompts)] = prompts,
                [nameof(LexxyEditor.PromptProvider)] = previousProvider,
            }));
        await WaitUntilAsync(() => editor.IsReady);

        // Enumeration intentionally blocks; keep it off the test/renderer synchronization context.
        var query = Task.Run(
            () => editor.QueryPromptAsync("people", "al", "source", 1, 1),
            TestContext.Current.CancellationToken);
        await previousProvider.Items.EnumerationStarted.Task.WaitAsync(
            TestTimeout,
            TestContext.Current.CancellationToken);

        var replacementRender = renderer.RenderAsync(
            componentId,
            ParameterView.FromDictionary(new Dictionary<string, object?>
            {
                [nameof(LexxyEditor.Value)] = "<p>prompt</p>",
                [nameof(LexxyEditor.Prompts)] = prompts,
                [nameof(LexxyEditor.PromptProvider)] = replacementProvider,
            }));

        try
        {
            await previousProvider.Cancelled.Task.WaitAsync(
                TestTimeout,
                TestContext.Current.CancellationToken);
        }
        finally
        {
            previousProvider.Items.ReleaseEnumeration();
        }

        await replacementRender.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);
        Assert.Empty(await query.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
    }

    [Theory]
    [InlineData("focus")]
    [InlineData("flush")]
    [InlineData("commit")]
    public async Task InitialCanonicalCorrectionCanReenterEditorApis(string operation)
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
        var callbackCount = 0;
        var initializedCount = 0;
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                rawValue,
                "document",
                onInitialized: () => initializedCount += 1,
                onValueChangedAsync: async value =>
                {
                    callbackCount += 1;
                    Assert.Equal(1, callbackCount);
                    Assert.True(editor.IsReady);
                    switch (operation)
                    {
                        case "focus":
                            await editor.FocusAsync(TestContext.Current.CancellationToken);
                            break;
                        case "flush":
                            Assert.Equal(value, await editor.FlushAsync(TestContext.Current.CancellationToken));
                            break;
                        case "commit":
                            await editor.CommitAsync(TestContext.Current.CancellationToken);
                            break;
                        default:
                            throw new InvalidOperationException($"Unexpected operation '{operation}'.");
                    }
                })).WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Null(renderer.UnhandledException);
        Assert.Equal(1, callbackCount);
        Assert.Equal(1, initializedCount);
        Assert.Equal(canonicalValue, editor.Value);
        Assert.Equal(canonicalValue, runtime.Module.BrowserHtml);
        Assert.Equal(0, runtime.Module.SnapshotCount);
    }

    private sealed class BlockingPromptProvider : ILexxyPromptProvider
    {
        public TaskCompletionSource Started { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public TaskCompletionSource Cancelled { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public async ValueTask<IReadOnlyList<LexxyPromptItem>> GetItemsAsync(
            string promptKey,
            string query,
            CancellationToken cancellationToken)
        {
            Started.SetResult();
            try
            {
                await Task.Delay(Timeout.InfiniteTimeSpan, cancellationToken);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                Cancelled.SetResult();
                throw;
            }

            return [];
        }
    }

    private sealed class EnumerationBlockingPromptProvider : ILexxyPromptProvider, IDisposable
    {
        private CancellationTokenRegistration _cancellationRegistration;

        public BlockingPromptItemList Items { get; } = new();

        public TaskCompletionSource Cancelled { get; } =
            new(TaskCreationOptions.RunContinuationsAsynchronously);

        public async ValueTask<IReadOnlyList<LexxyPromptItem>> GetItemsAsync(
            string promptKey,
            string query,
            CancellationToken cancellationToken)
        {
            _cancellationRegistration = cancellationToken.Register(() =>
            {
                Cancelled.TrySetResult();
                Items.ReleaseEnumeration();
            });
            await Task.Yield();
            return Items;
        }

        public void Dispose()
        {
            _cancellationRegistration.Dispose();
            Items.Dispose();
        }
    }

    private sealed class BlockingPromptItemList : IReadOnlyList<LexxyPromptItem>, IDisposable
    {
        private readonly ManualResetEventSlim _enumerationRelease = new();
        private readonly LexxyPromptItem _item = new("alice", "Alice", "Alice");

        public TaskCompletionSource EnumerationStarted { get; } =
            new(TaskCreationOptions.RunContinuationsAsynchronously);

        public int Count
        {
            get
            {
                EnumerationStarted.TrySetResult();
                if (!_enumerationRelease.Wait(TestTimeout))
                {
                    throw new TimeoutException("Prompt-item enumeration was not released.");
                }

                return 1;
            }
        }

        public LexxyPromptItem this[int index] => index == 0
            ? _item
            : throw new ArgumentOutOfRangeException(nameof(index));

        public void ReleaseEnumeration() => _enumerationRelease.Set();

        public IEnumerator<LexxyPromptItem> GetEnumerator()
        {
            yield return _item;
        }

        System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() => GetEnumerator();

        public void Dispose() => _enumerationRelease.Dispose();
    }

    private sealed class RecordingEmbedProvider : ILexxyEmbedProvider
    {
        public Uri? Candidate { get; private set; }

        public ValueTask<LexxyEmbedDiscoveryResult?> DiscoverAsync(
            Uri candidate,
            CancellationToken cancellationToken = default)
        {
            Candidate = candidate;
            return ValueTask.FromResult<LexxyEmbedDiscoveryResult?>(
                new("embed-1", "Example article"));
        }
    }

    [Theory]
    [InlineData(null)]
    [InlineData("<p><br></p>")]
    public async Task RawBlankParametersAreCorrectedToCanonicalEmpty(string? rawValue)
    {
        var receivedValues = new List<string>();
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(rawValue, "document", receivedValues.Add));
        await WaitUntilAsync(() => editor.IsReady && receivedValues.Count == 1);

        Assert.Equal(string.Empty, Assert.Single(receivedValues));
        Assert.Equal(string.Empty, editor.Value);
        Assert.Equal(string.Empty, runtime.Module.BrowserHtml);

        await renderer.RenderAsync(
            componentId,
            Parameters(string.Empty, "document", receivedValues.Add));

        Assert.Single(receivedValues);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task DistinctRawBlankDuringCorrectionReceivesItsOwnCanonicalCallback()
    {
        const string firstRawValue = "<p><br></p>";
        const string secondRawValue = " \t ";
        var receivedValues = new List<string>();
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> correctionHandler = null!;
        correctionHandler = async value =>
        {
            receivedValues.Add(value);
            await renderer.RenderAsync(
                componentId,
                Parameters(
                    receivedValues.Count == 1 ? secondRawValue : string.Empty,
                    "document",
                    onValueChangedAsync: correctionHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                firstRawValue,
                "document",
                onValueChangedAsync: correctionHandler));
        await WaitUntilAsync(() => receivedValues.Count == 2);

        Assert.Equal([string.Empty, string.Empty], receivedValues);
        Assert.Equal(string.Empty, editor.Value);
        Assert.Equal(string.Empty, runtime.Module.BrowserHtml);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ScalarPreparedValueIsMeasuredIndependentlyOfBrowserMetadata()
    {
        var oversizedValue = $"<p>{new string('X', 200)}</p>";
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                streamThresholdBytes: 64,
                maximumDocumentBytes: 128));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.ReportedByteLength = 1;
        runtime.Module.Edit(oversizedValue);
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => _ = await renderer.Dispatcher.InvokeAsync(async () => await editor.FlushAsync(TestContext.Current.CancellationToken)));

        Assert.Contains("configured maximum is 128 bytes", exception.Message, StringComparison.Ordinal);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task ObsoleteDocumentTooLargeNotificationIsIgnoredAfterLimitChange()
    {
        var errors = new List<string>();
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document",
                onError: errors.Add,
                maximumDocumentBytes: 100_000));
        await WaitUntilAsync(() => editor.IsReady);

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                "document",
                onError: errors.Add,
                maximumDocumentBytes: 200_000));

        await editor.NotifyDocumentTooLargeAsync(
            actualBytes: 150_000,
            maximumBytes: 100_000,
            documentGeneration: runtime.Module.DocumentGeneration);

        Assert.Empty(errors);
        Assert.Null(editor.LastError);
        Assert.Null(renderer.UnhandledException);
    }

    [Fact]
    public async Task CanceledFlushWaitingForCommitSerializationDoesNotInvokeCallbacks()
    {
        var callbackStarted = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseCallback = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var callbackCount = 0;
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        Func<string, Task> bindingHandler = null!;
        bindingHandler = async value =>
        {
            callbackCount += 1;
            callbackStarted.TrySetResult(true);
            await releaseCallback.Task;
            await renderer.RenderAsync(
                componentId,
                Parameters(value, onValueChangedAsync: bindingHandler));
        };

        await renderer.RenderAsync(
            componentId,
            Parameters(
                "<p>A</p>",
                onValueChangedAsync: bindingHandler));
        await WaitUntilAsync(() => editor.IsReady);

        runtime.Module.Edit("<p>B</p>");
        var firstCommit = renderer.Dispatcher.InvokeAsync(
            () => editor.NotifyCommittedAsync(
                "<p>B</p>",
                runtime.Module.Revision,
                isBlank: false,
                runtime.Module.Sequence,
                runtime.Module.DocumentGeneration));
        await callbackStarted.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        runtime.Module.Edit("<p>C</p>");
        var prepareCount = runtime.Module.PrepareCount;
        using var cancellation = new CancellationTokenSource();
        var canceledFlush = renderer.Dispatcher.InvokeAsync(
            async () => await editor.FlushAsync(cancellation.Token));
        await WaitUntilAsync(() => runtime.Module.PrepareCount > prepareCount);
        cancellation.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            async () => _ = await canceledFlush.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        releaseCallback.TrySetResult(true);
        _ = await firstCommit.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        Assert.Equal(1, callbackCount);
        Assert.Equal("<p>B</p>", editor.Value);
        Assert.Equal("<p>C</p>", runtime.Module.BrowserHtml);
        Assert.Equal(0, runtime.Module.SnapshotCount);
        Assert.Null(renderer.UnhandledException);
    }

}

#pragma warning restore BL0006
