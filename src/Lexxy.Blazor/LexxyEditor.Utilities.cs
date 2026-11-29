using System.Globalization;
using System.Text;
using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    private async Task WaitUntilReadyAsync(CancellationToken cancellationToken)
    {
        ObjectDisposedException.ThrowIf(_disposed, this);
        await _ready.Task.WaitAsync(cancellationToken);
        ObjectDisposedException.ThrowIf(_disposed, this);
    }

    private async Task RequestRenderAsync()
    {
        if (!_disposed)
        {
            await InvokeAsync(StateHasChanged);
        }
    }

    private void ValidateParameters()
    {
        if (!Enum.IsDefined(UpdateMode))
        {
            throw new ArgumentOutOfRangeException(nameof(UpdateMode));
        }

        if (DebounceDelay.TotalMilliseconds < 1 || DebounceDelay.TotalMilliseconds > int.MaxValue)
        {
            throw new ArgumentOutOfRangeException(nameof(DebounceDelay));
        }

        if (DebounceMaximumWait < DebounceDelay || DebounceMaximumWait.TotalMilliseconds > int.MaxValue)
        {
            throw new ArgumentOutOfRangeException(nameof(DebounceMaximumWait));
        }

        if (StreamThresholdBytes <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(StreamThresholdBytes));
        }

        if (MaximumDocumentBytes < StreamThresholdBytes)
        {
            throw new ArgumentOutOfRangeException(nameof(MaximumDocumentBytes));
        }

        if (Attachments)
        {
            if (string.IsNullOrWhiteSpace(AttachmentEndpoint))
            {
                throw new InvalidOperationException(
                    "AttachmentEndpoint is required when attachment insertion is enabled.");
            }

            if (!AttachmentEndpoint.StartsWith('/', StringComparison.Ordinal)
                || AttachmentEndpoint.StartsWith("//", StringComparison.Ordinal)
                || AttachmentEndpoint.EndsWith('/', StringComparison.Ordinal)
                || AttachmentEndpoint.Contains('?')
                || AttachmentEndpoint.Contains('#'))
            {
                throw new ArgumentException(
                    "AttachmentEndpoint must be a root-relative path without a trailing slash, query, or fragment.",
                    nameof(AttachmentEndpoint));
            }
        }

        _ = NormalizePrompts();
        _ = NormalizeToolbar();
        _ = NormalizeJavaScriptExtensions();
        _ = RequireBoundedText(AccessibleLabel, nameof(AccessibleLabel), 256);
    }

    private void EnsureWithinMaximumSize(string html)
    {
        EnsureWithinMaximumSize(html, MaximumDocumentBytes);
    }

    private static void EnsureWithinMaximumSize(string html, long maximumDocumentBytes)
    {
        var byteCount = Encoding.UTF8.GetByteCount(html);
        if (byteCount > maximumDocumentBytes)
        {
            throw new InvalidOperationException(
                $"The editor document is {byteCount.ToString(CultureInfo.InvariantCulture)} UTF-8 bytes; " +
                $"the configured maximum is {maximumDocumentBytes.ToString(CultureInfo.InvariantCulture)} bytes.");
        }
    }

    private static string? JoinCssClasses(string? first, string? second)
    {
        if (string.IsNullOrWhiteSpace(first))
        {
            return string.IsNullOrWhiteSpace(second) ? null : second;
        }

        return string.IsNullOrWhiteSpace(second) ? first : $"{first} {second}";
    }

    private static async ValueTask DisposeBrowserSessionAsync(BrowserSession session)
    {
        if (!session.TryBeginDispose())
        {
            return;
        }

        await DisposeBrowserResourcesAsync(
            session.Module,
            session.EditorHandle,
            session.DotNetReference);
    }

    private static async ValueTask DisposeBrowserResourcesAsync(
        IJSObjectReference? module,
        IJSObjectReference? editorHandle,
        DotNetObjectReference<LexxyJsCallbacks>? dotNetReference)
    {
        if (module is not null && editorHandle is not null)
        {
            try
            {
                await module.InvokeVoidAsync(LexxyJsProtocol.Operation.Dispose, editorHandle);
            }
            catch (JSDisconnectedException)
            {
                // A disconnected Interactive Server circuit cannot run browser cleanup.
            }
            catch (JSException)
            {
                // Reference disposal below must still run when bridge cleanup fails.
            }
            catch (ObjectDisposedException)
            {
                // The module was already disposed by a concurrent cleanup path.
            }
            catch (TaskCanceledException)
            {
                // Browser cleanup is best-effort during host shutdown.
            }
        }

        if (editorHandle is not null)
        {
            await DisposeJsReferenceAsync(editorHandle);
        }

        dotNetReference?.Dispose();

        if (module is not null)
        {
            await DisposeJsReferenceAsync(module);
        }
    }

    private static async ValueTask DisposeJsReferenceAsync(IJSObjectReference reference)
    {
        try
        {
            await reference.DisposeAsync();
        }
        catch (JSDisconnectedException)
        {
            // A disconnected Interactive Server circuit cannot acknowledge disposal.
        }
        catch (TaskCanceledException)
        {
            // Browser disposal is best-effort during host shutdown.
        }
        catch (JSException)
        {
            // Reference disposal is already best-effort once JavaScript fails.
        }
        catch (ObjectDisposedException)
        {
            // Idempotent cleanup tolerates an already disposed reference.
        }
    }
}
