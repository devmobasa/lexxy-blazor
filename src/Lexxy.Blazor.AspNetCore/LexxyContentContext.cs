using System.Security.Claims;

namespace Lexxy.Blazor.AspNetCore;

/// <summary>
/// Supplies the authorization context used while processing structured content.
/// </summary>
/// <param name="User">The current principal.</param>
/// <param name="TenantId">The optional host tenant boundary.</param>
public sealed record LexxyContentContext(ClaimsPrincipal User, string? TenantId = null);
