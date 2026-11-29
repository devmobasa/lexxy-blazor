namespace Lexxy.Blazor.AspNetCore;

internal sealed class DefaultLexxyReferenceAuthorizer : ILexxyReferenceAuthorizer
{
    public ValueTask<bool> IsAuthorizedAsync(
        string reference,
        string kind,
        LexxyContentContext context,
        CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return ValueTask.FromResult(false);
    }
}
