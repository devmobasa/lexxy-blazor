namespace Lexxy.Blazor.AspNetCore;

internal sealed class DefaultLexxyReferenceResolver : ILexxyReferenceResolver
{
    public ValueTask<string> HydrateAsync(
        string canonicalHtml,
        LexxyHydrationTarget target,
        LexxyContentContext context,
        CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return ValueTask.FromResult(canonicalHtml);
    }
}
