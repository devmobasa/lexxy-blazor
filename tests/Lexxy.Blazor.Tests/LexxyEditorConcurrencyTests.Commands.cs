using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;

#pragma warning disable BL0006 // A minimal renderer is intentional for deterministic component lifecycle tests.

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyEditorConcurrencyTests
{
    [Fact]
    public async Task EmptyReadableTextDoesNotRequireAZeroLengthStream()
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(componentId, Parameters(string.Empty));
        await WaitUntilAsync(() => editor.IsReady);

        Assert.Equal(string.Empty, await editor.ReadTextAsync(TestContext.Current.CancellationToken));
        Assert.Null(runtime.Module.LastTextStream);
    }

    [Fact]
    public async Task ReadableTextStreamsLargeUtf8ContentAndReleasesTheReference()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.ReadableText = string.Concat(Enumerable.Repeat("文🌍", 20_000));
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(componentId, Parameters("<p>text</p>"));
        await WaitUntilAsync(() => editor.IsReady);

        var text = await editor.ReadTextAsync(TestContext.Current.CancellationToken);

        Assert.Equal(runtime.Module.ReadableText, text);
        Assert.NotNull(runtime.Module.LastTextStream);
        Assert.Equal(140_000, runtime.Module.LastTextStream.Length);
        Assert.True(runtime.Module.LastTextStream.IsDisposed);
    }

    [Fact]
    public async Task ReadableTextEnforcesTheDotNetSizeLimitAndReleasesTheFailedStream()
    {
        var runtime = new GatedJsRuntime();
        runtime.Module.ReadableText = new string('文', 6000);
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(componentId, Parameters("<p>text</p>", maximumDocumentBytes: 16384));
        await WaitUntilAsync(() => editor.IsReady);

        await Assert.ThrowsAsync<ArgumentOutOfRangeException>(
            async () => await editor.ReadTextAsync(TestContext.Current.CancellationToken));

        Assert.NotNull(runtime.Module.LastTextStream);
        Assert.True(runtime.Module.LastTextStream.IsDisposed);
        runtime.Module.ReadableText = "retry";
        Assert.Equal("retry", await editor.ReadTextAsync(TestContext.Current.CancellationToken));
    }

    [Theory]
    [InlineData("focus")]
    [InlineData("readTextForTransfer")]
    [InlineData("undo")]
    [InlineData("redo")]
    [InlineData("insertText")]
    [InlineData("insertHtml")]
    public async Task PublicInteropFailuresRemainObservableAndReleaseTheCommandLock(string operation)
    {
        var runtime = new GatedJsRuntime();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        await renderer.RenderAsync(componentId, Parameters("<p>text</p>"));
        await WaitUntilAsync(() => editor.IsReady);
        runtime.Module.FailingCommand = operation;

        var exception = await Assert.ThrowsAsync<JSException>(async () =>
        {
            switch (operation)
            {
                case "focus": await editor.FocusAsync(TestContext.Current.CancellationToken); break;
                case "readTextForTransfer": _ = await editor.ReadTextAsync(TestContext.Current.CancellationToken); break;
                case "undo": await editor.UndoAsync(TestContext.Current.CancellationToken); break;
                case "redo": await editor.RedoAsync(TestContext.Current.CancellationToken); break;
                case "insertText": await editor.InsertTextAsync("text", TestContext.Current.CancellationToken); break;
                case "insertHtml": await editor.InsertHtmlAsync("<b>text</b>", TestContext.Current.CancellationToken); break;
                default: throw new InvalidOperationException("Unexpected command.");
            }
        });

        Assert.Equal(exception.Message, editor.LastError);
        runtime.Module.FailingCommand = null;
        await editor.UndoAsync(TestContext.Current.CancellationToken);
        Assert.Equal(1, runtime.Module.UndoCount);
    }

    [Theory]
    [InlineData(nameof(LexxyEditor.Disabled))]
    [InlineData(nameof(LexxyEditor.ReadOnly))]
    public async Task UnfurlDoesNotInsertWhenEditingIsDisabledDuringDiscovery(string parameter)
    {
        var runtime = new GatedJsRuntime();
        var provider = new GatedEmbedProvider();
        var editor = CreateEditor(runtime);
        using var renderer = new TestRenderer();
        var componentId = await renderer.AttachAsync(editor);
        var parameters = new Dictionary<string, object?>
        {
            [nameof(LexxyEditor.Value)] = "<p>link</p>",
            [nameof(LexxyEditor.EmbedProvider)] = provider,
        };
        await renderer.RenderAsync(componentId, ParameterView.FromDictionary(parameters));
        await WaitUntilAsync(() => editor.IsReady);
        var unfurl = editor.UnfurlLinkAsync("https://example.test/article", TestContext.Current.CancellationToken).AsTask();
        await provider.Started.Task.WaitAsync(TestTimeout, TestContext.Current.CancellationToken);

        parameters[parameter] = true;
        await renderer.RenderAsync(componentId, ParameterView.FromDictionary(parameters));
        provider.Result.SetResult(new LexxyEmbedDiscoveryResult("embed_1", "Example"));

        Assert.False(await unfurl.WaitAsync(TestTimeout, TestContext.Current.CancellationToken));
        Assert.Equal(0, runtime.Module.InsertEmbedCount);
    }

    private sealed class GatedEmbedProvider : ILexxyEmbedProvider
    {
        public TaskCompletionSource<bool> Started { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public TaskCompletionSource<LexxyEmbedDiscoveryResult?> Result { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public async ValueTask<LexxyEmbedDiscoveryResult?> DiscoverAsync(Uri candidate, CancellationToken cancellationToken = default)
        {
            Started.SetResult(true);
            return await Result.Task.WaitAsync(cancellationToken);
        }
    }
}
