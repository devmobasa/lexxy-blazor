using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    private readonly object _embedRequestLock = new();
    private CancellationTokenSource? _embedRequestCancellation;
    private long _embedRequestSequence;
    private ILexxyEmbedProvider? _configuredEmbedProvider;

    /// <summary>Discovers and inserts an embed at the current selection. Returns false when unsupported.</summary>
    public async ValueTask<bool> UnfurlLinkAsync(string candidateUrl, CancellationToken cancellationToken = default)
    {
        ObjectDisposedException.ThrowIf(_disposed, this);
        var provider = EmbedProvider;
        if (provider is null)
        {
            throw new InvalidOperationException("EmbedProvider is required to unfurl links.");
        }

        var candidate = NormalizeEmbedCandidate(candidateUrl);
        var documentGeneration = _desiredDocument?.Generation
            ?? throw new InvalidOperationException("Editor parameters have not been initialized.");
        CancellationTokenSource requestCancellation;
        long requestSequence;
        lock (_embedRequestLock)
        {
            _embedRequestCancellation?.Cancel();
            _embedRequestCancellation?.Dispose();
            requestCancellation = CancellationTokenSource.CreateLinkedTokenSource(
                cancellationToken,
                _lifecycleCancellation.Token);
            _embedRequestCancellation = requestCancellation;
            requestSequence = ++_embedRequestSequence;
        }

        try
        {
            var result = await provider.DiscoverAsync(candidate, requestCancellation.Token);
            if (result is null)
            {
                return false;
            }

            var insertion = NormalizeStructuredInsertion(
                "Embed",
                new LexxyStructuredInsertion("embed", result.Reference, result.AccessibleText)
                {
                    PresentationText = result.PresentationText,
                });

            await WaitUntilReadyAsync(requestCancellation.Token);
            await _browserOperationLock.WaitAsync(requestCancellation.Token);
            try
            {
                lock (_embedRequestLock)
                {
                    if (requestSequence != _embedRequestSequence
                        || !ReferenceEquals(_embedRequestCancellation, requestCancellation)
                        || !ReferenceEquals(EmbedProvider, provider)
                        || _desiredDocument?.Generation != documentGeneration
                        || Disabled
                        || ReadOnly)
                    {
                        return false;
                    }
                }

                var session = GetActiveBrowserSession();
                return await session.Module.InvokeAsync<bool>(
                    LexxyJsProtocol.Operation.InsertEmbed,
                    requestCancellation.Token,
                    session.EditorHandle,
                    insertion,
                    documentGeneration);
            }
            finally
            {
                _browserOperationLock.Release();
            }
        }
        catch (JSException exception)
        {
            LastError = exception.Message;
            throw;
        }
        finally
        {
            lock (_embedRequestLock)
            {
                if (ReferenceEquals(_embedRequestCancellation, requestCancellation))
                {
                    _embedRequestCancellation = null;
                    requestCancellation.Dispose();
                }
            }
        }
    }

    private static Uri NormalizeEmbedCandidate(string candidateUrl)
    {
        if (string.IsNullOrWhiteSpace(candidateUrl)
            || candidateUrl.Length > 2048
            || !Uri.TryCreate(candidateUrl.Trim(), UriKind.Absolute, out var candidate)
            || (candidate.Scheme != Uri.UriSchemeHttp && candidate.Scheme != Uri.UriSchemeHttps)
            || string.IsNullOrEmpty(candidate.Host)
            || !string.IsNullOrEmpty(candidate.UserInfo))
        {
            throw new ArgumentException(
                "Embed candidates must be absolute HTTP(S) URLs without user information.",
                nameof(candidateUrl));
        }

        return candidate;
    }

    private void CancelActiveEmbedRequest()
    {
        lock (_embedRequestLock)
        {
            _embedRequestSequence += 1;
            _embedRequestCancellation?.Cancel();
            _embedRequestCancellation?.Dispose();
            _embedRequestCancellation = null;
        }
    }

    private void TrackEmbedProvider()
    {
        if (ReferenceEquals(_configuredEmbedProvider, EmbedProvider))
        {
            return;
        }

        CancelActiveEmbedRequest();
        _configuredEmbedProvider = EmbedProvider;
    }
}
