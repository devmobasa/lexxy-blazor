using Microsoft.AspNetCore.Http;

namespace Lexxy.Blazor.AspNetCore;

/// <summary>Creates the user and tenant context for Lexxy HTTP requests.</summary>
public interface ILexxyContentContextFactory
{
    /// <summary>Creates the current request context.</summary>
    ValueTask<LexxyContentContext> CreateAsync(
        HttpContext httpContext,
        CancellationToken cancellationToken = default);
}
