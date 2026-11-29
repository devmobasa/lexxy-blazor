using Microsoft.AspNetCore.Components;

namespace Lexxy.Blazor.Tests;

public sealed class LexxyEditorParameterTests
{
    [Fact]
    public async Task SubMillisecondDebounceDelayIsRejected()
    {
        var editor = new LexxyEditor();
        var parameters = ParameterView.FromDictionary(new Dictionary<string, object?>
        {
            [nameof(LexxyEditor.DebounceDelay)] = TimeSpan.FromTicks(TimeSpan.TicksPerMillisecond - 1),
        });

        var exception = await Assert.ThrowsAsync<ArgumentOutOfRangeException>(
            () => editor.SetParametersAsync(parameters));

        Assert.Equal(nameof(LexxyEditor.DebounceDelay), exception.ParamName);
    }

    [Fact]
    public async Task UnknownUpdateModeIsRejected()
    {
        var exception = await SetInvalidParameterAsync(
            nameof(LexxyEditor.UpdateMode),
            (LexxyUpdateMode)int.MaxValue);

        Assert.Equal(nameof(LexxyEditor.UpdateMode), exception.ParamName);
    }

    [Fact]
    public async Task DebounceMaximumWaitBeforeDelayIsRejected()
    {
        var exception = await Assert.ThrowsAsync<ArgumentOutOfRangeException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.DebounceDelay)] = TimeSpan.FromSeconds(2),
                    [nameof(LexxyEditor.DebounceMaximumWait)] = TimeSpan.FromSeconds(1),
                })));

        Assert.Equal(nameof(LexxyEditor.DebounceMaximumWait), exception.ParamName);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-1)]
    public async Task NonPositiveStreamThresholdIsRejected(int threshold)
    {
        var exception = await SetInvalidParameterAsync(
            nameof(LexxyEditor.StreamThresholdBytes),
            threshold);

        Assert.Equal(nameof(LexxyEditor.StreamThresholdBytes), exception.ParamName);
    }

    [Fact]
    public async Task MaximumDocumentBelowStreamThresholdIsRejected()
    {
        var exception = await Assert.ThrowsAsync<ArgumentOutOfRangeException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.StreamThresholdBytes)] = 1024,
                    [nameof(LexxyEditor.MaximumDocumentBytes)] = 512L,
                })));

        Assert.Equal(nameof(LexxyEditor.MaximumDocumentBytes), exception.ParamName);
    }

    [Fact]
    public async Task AttachmentsRequireAnEndpoint()
    {
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.Attachments)] = true,
                })));

        Assert.Contains(nameof(LexxyEditor.AttachmentEndpoint), exception.Message, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("https://uploads.example.test")]
    [InlineData("//uploads.example.test")]
    [InlineData("/_lexxy/attachments/")]
    [InlineData("/_lexxy/attachments?tenant=a")]
    public async Task AttachmentEndpointMustBeASafeRootRelativePath(string endpoint)
    {
        var exception = await Assert.ThrowsAsync<ArgumentException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.Attachments)] = true,
                    [nameof(LexxyEditor.AttachmentEndpoint)] = endpoint,
                })));

        Assert.Equal(nameof(LexxyEditor.AttachmentEndpoint), exception.ParamName);
    }

    [Fact]
    public async Task DuplicatePromptTriggersAreRejected()
    {
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                Items = [new LexxyPromptItem("one", "One", "One")],
            },
            new LexxyPromptDefinition("teams", "@")
            {
                Items = [new LexxyPromptItem("two", "Two", "Two")],
            },
        };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?> { [nameof(LexxyEditor.Prompts)] = prompts })));

        Assert.Contains("trigger '@' is duplicated", exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task ProviderBackedPromptRequiresProvider()
    {
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                SourceMode = LexxyPromptSourceMode.Remote,
            },
        };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?> { [nameof(LexxyEditor.Prompts)] = prompts })));

        Assert.Contains(nameof(LexxyEditor.PromptProvider), exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task StructuredPromptRequiresAValidInsertionOnEveryItem()
    {
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                InsertionMode = LexxyPromptInsertionMode.Structured,
                Items = [new LexxyPromptItem("one", "One", string.Empty)],
            },
        };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?> { [nameof(LexxyEditor.Prompts)] = prompts })));

        Assert.Contains("requires at least one insertion", exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task ProviderBackedStructuredPromptRequiresDeclaredKinds()
    {
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                SourceMode = LexxyPromptSourceMode.Remote,
                InsertionMode = LexxyPromptInsertionMode.Structured,
                Items =
                [
                    new LexxyPromptItem("ignored", "Ignored", string.Empty)
                    {
                        StructuredInsertions = [new LexxyStructuredInsertion("person", "ignored", "Ignored")],
                    },
                ],
            },
        };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.Prompts)] = prompts,
                    [nameof(LexxyEditor.PromptProvider)] = new EmptyPromptProvider(),
                })));

        Assert.Contains(nameof(LexxyPromptDefinition.StructuredKinds), exception.Message, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("Bad/Kind")]
    [InlineData("_person")]
    [InlineData("-person")]
    public async Task StructuredPromptRejectsUnsafeHostDefinedKinds(string kind)
    {
        var prompts = new[]
        {
            new LexxyPromptDefinition("people", "@")
            {
                InsertionMode = LexxyPromptInsertionMode.Structured,
                Items =
                [
                    new LexxyPromptItem("one", "One", string.Empty)
                    {
                        StructuredInsertions = [new LexxyStructuredInsertion(kind, "one", "One")],
                    },
                ],
            },
        };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?> { [nameof(LexxyEditor.Prompts)] = prompts })));

        Assert.Contains("unsupported characters", exception.Message, StringComparison.Ordinal);
    }

    private sealed class EmptyPromptProvider : ILexxyPromptProvider
    {
        public ValueTask<IReadOnlyList<LexxyPromptItem>> GetItemsAsync(
            string promptKey,
            string query,
            CancellationToken cancellationToken = default) => ValueTask.FromResult<IReadOnlyList<LexxyPromptItem>>([]);
    }

    [Fact]
    public async Task TypedToolbarRejectsDuplicateCommands()
    {
        var toolbar = new LexxyToolbarConfiguration(
        [
            new([new(LexxyToolbarCommand.Bold)]),
            new([new(LexxyToolbarCommand.Bold)]),
        ]);

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.ToolbarConfiguration)] = toolbar,
                })));

        Assert.Contains("invalid or duplicated", exception.Message, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("https://example.test/extension.js")]
    [InlineData("//example.test/extension.js")]
    [InlineData("/extensions/../extension.js")]
    public async Task JavaScriptExtensionsRequireSafeLocalModulePaths(string modulePath)
    {
        var extensions = new[] { new LexxyJavaScriptExtension(modulePath, "createExtension") };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.JavaScriptExtensions)] = extensions,
                })));

        Assert.Contains("local root-relative", exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task JavaScriptExtensionOptionsAreBounded()
    {
        var extensions = new[]
        {
            new LexxyJavaScriptExtension("/extension.js", "createExtension")
            {
                Options = new Dictionary<string, string?> { ["key"] = new string('x', 2049) },
            },
        };

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.JavaScriptExtensions)] = extensions,
                })));

        Assert.Contains("cannot exceed", exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task AccessibleLabelCannotBeBlank()
    {
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(LexxyEditor.AccessibleLabel)] = " ",
                })));

        Assert.Contains(nameof(LexxyEditor.AccessibleLabel), exception.Message, StringComparison.Ordinal);
    }

    private static Task<ArgumentOutOfRangeException> SetInvalidParameterAsync(
        string name,
        object value) =>
        Assert.ThrowsAsync<ArgumentOutOfRangeException>(
            () => new LexxyEditor().SetParametersAsync(ParameterView.FromDictionary(
                new Dictionary<string, object?> { [name] = value })));

}
