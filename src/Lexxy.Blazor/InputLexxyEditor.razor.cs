using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Forms;

namespace Lexxy.Blazor;

/// <summary>A form-aware Lexxy editor that participates in <see cref="EditContext"/> validation.</summary>
public partial class InputLexxyEditor
{
    private const int DefaultStreamThresholdBytes = 16 * 1024;
    private const long DefaultMaximumDocumentBytes = 1024 * 1024;
    private LexxyEditor? _editor;

    /// <inheritdoc cref="LexxyEditor.UpdateMode"/>
    [Parameter] public LexxyUpdateMode UpdateMode { get; set; } = LexxyUpdateMode.OnBlur;

    /// <inheritdoc cref="LexxyEditor.DebounceDelay"/>
    [Parameter] public TimeSpan DebounceDelay { get; set; } = TimeSpan.FromMilliseconds(500);

    /// <inheritdoc cref="LexxyEditor.DebounceMaximumWait"/>
    [Parameter] public TimeSpan DebounceMaximumWait { get; set; } = TimeSpan.FromSeconds(2);

    /// <inheritdoc cref="LexxyEditor.StreamThresholdBytes"/>
    [Parameter] public int StreamThresholdBytes { get; set; } = DefaultStreamThresholdBytes;

    /// <inheritdoc cref="LexxyEditor.MaximumDocumentBytes"/>
    [Parameter] public long MaximumDocumentBytes { get; set; } = DefaultMaximumDocumentBytes;

    /// <inheritdoc cref="LexxyEditor.RichText"/>
    [Parameter] public bool RichText { get; set; } = true;

    /// <inheritdoc cref="LexxyEditor.Markdown"/>
    [Parameter] public bool Markdown { get; set; } = true;

    /// <inheritdoc cref="LexxyEditor.MultiLine"/>
    [Parameter] public bool MultiLine { get; set; } = true;

    /// <inheritdoc cref="LexxyEditor.Toolbar"/>
    [Parameter] public bool Toolbar { get; set; } = true;

    /// <inheritdoc cref="LexxyEditor.AccessibleLabel"/>
    [Parameter] public string AccessibleLabel { get; set; } = "Rich text editor";

    /// <inheritdoc cref="LexxyEditor.ToolbarConfiguration"/>
    [Parameter] public LexxyToolbarConfiguration? ToolbarConfiguration { get; set; }

    /// <inheritdoc cref="LexxyEditor.JavaScriptExtensions"/>
    [Parameter] public IReadOnlyList<LexxyJavaScriptExtension>? JavaScriptExtensions { get; set; }

    /// <inheritdoc cref="LexxyEditor.Attachments"/>
    [Parameter] public bool Attachments { get; set; }

    /// <inheritdoc cref="LexxyEditor.AttachmentEndpoint"/>
    [Parameter] public string? AttachmentEndpoint { get; set; }

    /// <inheritdoc cref="LexxyEditor.PermittedAttachmentTypes"/>
    [Parameter] public IReadOnlyList<string>? PermittedAttachmentTypes { get; set; }

    /// <inheritdoc cref="LexxyEditor.Prompts"/>
    [Parameter] public IReadOnlyList<LexxyPromptDefinition>? Prompts { get; set; }

    /// <inheritdoc cref="LexxyEditor.PromptProvider"/>
    [Parameter] public ILexxyPromptProvider? PromptProvider { get; set; }

    /// <inheritdoc cref="LexxyEditor.EmbedProvider"/>
    [Parameter] public ILexxyEmbedProvider? EmbedProvider { get; set; }

    /// <inheritdoc cref="LexxyEditor.Placeholder"/>
    [Parameter] public string? Placeholder { get; set; }

    /// <inheritdoc cref="LexxyEditor.AutoFocus"/>
    [Parameter] public bool AutoFocus { get; set; }

    /// <inheritdoc cref="LexxyEditor.Disabled"/>
    [Parameter] public bool Disabled { get; set; }

    /// <inheritdoc cref="LexxyEditor.ReadOnly"/>
    [Parameter] public bool ReadOnly { get; set; }

    /// <inheritdoc cref="LexxyEditor.Required"/>
    [Parameter] public bool Required { get; set; }

    /// <inheritdoc cref="LexxyEditor.EditorId"/>
    [Parameter] public string? EditorId { get; set; }

    /// <inheritdoc cref="LexxyEditor.EditorClass"/>
    [Parameter] public string? EditorClass { get; set; } = "lexxy-content";

    /// <inheritdoc cref="LexxyEditor.HostClass"/>
    [Parameter] public string? HostClass { get; set; } = "lexxy-blazor-host";

    /// <inheritdoc cref="LexxyEditor.TabIndex"/>
    [Parameter] public int? TabIndex { get; set; }

    /// <inheritdoc cref="LexxyEditor.AutoCapitalize"/>
    [Parameter] public string? AutoCapitalize { get; set; }

    /// <inheritdoc cref="LexxyEditor.DocumentKey"/>
    [Parameter] public string? DocumentKey { get; set; }

    /// <inheritdoc cref="LexxyEditor.OnChange"/>
    [Parameter] public EventCallback<LexxyChangeEventArgs> OnChange { get; set; }

    /// <inheritdoc cref="LexxyEditor.OnCommit"/>
    [Parameter] public EventCallback<LexxyCommitEventArgs> OnCommit { get; set; }

    /// <inheritdoc cref="LexxyEditor.OnFocus"/>
    [Parameter] public EventCallback OnFocus { get; set; }

    /// <inheritdoc cref="LexxyEditor.OnBlur"/>
    [Parameter] public EventCallback OnBlur { get; set; }

    /// <inheritdoc cref="LexxyEditor.OnEditorInitialized"/>
    [Parameter] public EventCallback OnEditorInitialized { get; set; }

    /// <inheritdoc cref="LexxyEditor.OnError"/>
    [Parameter] public EventCallback<string> OnError { get; set; }

    /// <summary>Whether the browser editor is ready for commands.</summary>
    public bool IsReady => _editor?.IsReady == true;

    /// <summary>Moves browser focus into the editor.</summary>
    public ValueTask FocusAsync(CancellationToken cancellationToken = default) =>
        RequireEditor().FocusAsync(cancellationToken);

    /// <summary>Commits and returns the current canonical HTML.</summary>
    public ValueTask<string> FlushAsync(CancellationToken cancellationToken = default) =>
        RequireEditor().FlushAsync(cancellationToken);

    /// <summary>Returns the current readable plain text.</summary>
    public ValueTask<string> ReadTextAsync(CancellationToken cancellationToken = default) =>
        RequireEditor().ReadTextAsync(cancellationToken);

    /// <summary>Requests one undo operation.</summary>
    public ValueTask UndoAsync(CancellationToken cancellationToken = default) =>
        RequireEditor().UndoAsync(cancellationToken);

    /// <summary>Requests one redo operation.</summary>
    public ValueTask RedoAsync(CancellationToken cancellationToken = default) =>
        RequireEditor().RedoAsync(cancellationToken);

    /// <inheritdoc cref="LexxyEditor.InsertTextAsync"/>
    public ValueTask InsertTextAsync(string text, CancellationToken cancellationToken = default) =>
        RequireEditor().InsertTextAsync(text, cancellationToken);

    /// <inheritdoc cref="LexxyEditor.InsertHtmlAsync"/>
    public ValueTask InsertHtmlAsync(string html, CancellationToken cancellationToken = default) =>
        RequireEditor().InsertHtmlAsync(html, cancellationToken);

    /// <summary>Discovers and inserts an embed at the current selection.</summary>
    public ValueTask<bool> UnfurlLinkAsync(string candidateUrl, CancellationToken cancellationToken = default) =>
        RequireEditor().UnfurlLinkAsync(candidateUrl, cancellationToken);

    /// <inheritdoc/>
    protected override bool TryParseValueFromString(
        string? value,
        out string result,
        out string validationErrorMessage)
    {
        result = LexxyHtml.NormalizeBlank(value);
        validationErrorMessage = string.Empty;
        return true;
    }

    private string EffectiveHostClass => string.Join(
        ' ',
        new[] { HostClass, CssClass }.Where(static value => !string.IsNullOrWhiteSpace(value)));

    private Task HandleValueChangedAsync(string value)
    {
        CurrentValue = value;
        return Task.CompletedTask;
    }

    private LexxyEditor RequireEditor() =>
        _editor ?? throw new InvalidOperationException("The Lexxy editor has not rendered yet.");
}
