using Microsoft.JSInterop;

namespace Lexxy.Blazor;

internal sealed class LexxyJsCallbacks(LexxyEditor editor)
{
    [JSInvokable]
    public Task NotifyChangedAsync(
        long revision,
        bool isDirty,
        bool isBlank,
        bool canUndo,
        bool canRedo,
        long sequence,
        long documentGeneration) =>
        editor.NotifyChangedAsync(
            revision,
            isDirty,
            isBlank,
            canUndo,
            canRedo,
            sequence,
            documentGeneration);

    [JSInvokable]
    public Task<bool> NotifyCommittedAsync(
        string html,
        long revision,
        bool isBlank,
        long sequence,
        long documentGeneration) =>
        editor.NotifyCommittedAsync(html, revision, isBlank, sequence, documentGeneration);

    [JSInvokable]
    public Task<bool> NotifyCommittedFromStreamAsync(
        IJSStreamReference streamReference,
        long revision,
        bool isBlank,
        long sequence,
        long documentGeneration) =>
        editor.NotifyCommittedFromStreamAsync(
            streamReference,
            revision,
            isBlank,
            sequence,
            documentGeneration);

    [JSInvokable]
    public Task NotifyFocusAsync() => editor.NotifyFocusAsync();

    [JSInvokable]
    public Task NotifyBlurAsync() => editor.NotifyBlurAsync();

    [JSInvokable]
    public Task NotifyDocumentTooLargeAsync(
        long actualBytes,
        long maximumBytes,
        long documentGeneration) =>
        editor.NotifyDocumentTooLargeAsync(actualBytes, maximumBytes, documentGeneration);

    [JSInvokable]
    public Task NotifyErrorAsync(string message, long documentGeneration) =>
        editor.NotifyErrorAsync(message, documentGeneration);

    [JSInvokable]
    public Task<IReadOnlyList<LexxyEditor.PromptItemResult>> QueryPromptAsync(
        string promptKey,
        string query,
        string sourceInstance,
        long requestSequence,
        long documentGeneration) =>
        editor.QueryPromptAsync(promptKey, query, sourceInstance, requestSequence, documentGeneration);

    [JSInvokable]
    public void CancelPromptQuery(string promptKey, string sourceInstance, long requestSequence) =>
        editor.CancelPromptQuery(promptKey, sourceInstance, requestSequence);
}
