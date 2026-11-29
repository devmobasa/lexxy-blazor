using Microsoft.AspNetCore.Http;

namespace Lexxy.Blazor.AspNetCore;

internal sealed class DefaultLexxyContentContextFactory : ILexxyContentContextFactory
{
    public ValueTask<LexxyContentContext> CreateAsync(
        HttpContext httpContext,
        CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return ValueTask.FromResult(new LexxyContentContext(httpContext.User));
    }
}
