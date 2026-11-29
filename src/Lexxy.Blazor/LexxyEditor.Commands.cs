using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    /// <summary>Returns the editor's readable plain text, including attachment labels.</summary>
    public async ValueTask<string> ReadTextAsync(CancellationToken cancellationToken = default)
    {
        await WaitUntilReadyAsync(cancellationToken);
        await _browserOperationLock.WaitAsync(cancellationToken);
        try
        {
            var session = GetActiveBrowserSession();
            var maximumDocumentBytes = MaximumDocumentBytes;
            var result = await session.Module.InvokeAsync<ReadableTextResult>(
                LexxyJsProtocol.Operation.ReadTextForTransfer,
                cancellationToken,
                session.EditorHandle);
            await using var streamReference = result.Stream;
            return streamReference is null
                ? string.Empty
                : await ReadStreamAsync(streamReference, maximumDocumentBytes, cancellationToken);
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            _browserOperationLock.Release();
        }
    }

    /// <summary>Requests one undo operation from the browser editor.</summary>
    public ValueTask UndoAsync(CancellationToken cancellationToken = default) =>
        InvokeBrowserCommandAsync(LexxyJsProtocol.Operation.Undo, cancellationToken);

    /// <summary>Requests one redo operation from the browser editor.</summary>
    public ValueTask RedoAsync(CancellationToken cancellationToken = default) =>
        InvokeBrowserCommandAsync(LexxyJsProtocol.Operation.Redo, cancellationToken);

    /// <summary>
    /// Inserts plain text at the current selection, replacing the selected content.
    /// Line feeds become line breaks inside the current block. A null or empty
    /// value is a no-op that never reaches the browser. The browser ignores the
    /// request while the editor is disabled or read-only.
    /// </summary>
    public ValueTask InsertTextAsync(string text, CancellationToken cancellationToken = default) =>
        InsertAtSelectionAsync(LexxyJsProtocol.Operation.InsertText, text, cancellationToken);

    /// <summary>
    /// Parses an HTML fragment in the browser and inserts the resulting content at the
    /// current selection, replacing the selected content. A null or empty value is a
    /// no-op that never reaches the browser. The browser ignores the request while the
    /// editor is disabled or read-only. The fragment stays untrusted: browser-side
    /// conversion protects editor usability, and the resulting document is still
    /// validated by the server content pipeline before storage or rendering.
    /// </summary>
    public ValueTask InsertHtmlAsync(string html, CancellationToken cancellationToken = default) =>
        InsertAtSelectionAsync(LexxyJsProtocol.Operation.InsertHtml, html, cancellationToken);

    private async ValueTask InsertAtSelectionAsync(
        string operation,
        string content,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrEmpty(content))
        {
            return;
        }

        await WaitUntilReadyAsync(cancellationToken);
        await _browserOperationLock.WaitAsync(cancellationToken);
        try
        {
            var session = GetActiveBrowserSession();
            await session.Module.InvokeVoidAsync(
                operation,
                cancellationToken,
                session.EditorHandle,
                content);
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            _browserOperationLock.Release();
        }
    }

    private async ValueTask InvokeBrowserCommandAsync(
        string operation,
        CancellationToken cancellationToken)
    {
        await WaitUntilReadyAsync(cancellationToken);
        await _browserOperationLock.WaitAsync(cancellationToken);
        try
        {
            var session = GetActiveBrowserSession();
            await session.Module.InvokeVoidAsync(
                operation,
                cancellationToken,
                session.EditorHandle);
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            _browserOperationLock.Release();
        }
    }
}
