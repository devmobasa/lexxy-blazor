namespace Lexxy.Blazor.AspNetCore;

/// <summary>Authorizes structured references before they enter canonical storage.</summary>
public interface ILexxyReferenceAuthorizer
{
    /// <summary>Returns whether the current user and tenant may persist the reference.</summary>
    ValueTask<bool> IsAuthorizedAsync(
        string reference,
        string kind,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);
}
