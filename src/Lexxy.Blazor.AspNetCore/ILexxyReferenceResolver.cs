namespace Lexxy.Blazor.AspNetCore;

/// <summary>Resolves host-owned references for an authorized editor or rendering request.</summary>
public interface ILexxyReferenceResolver
{
    /// <summary>Hydrates canonical HTML for the requested destination.</summary>
    ValueTask<string> HydrateAsync(
        string canonicalHtml,
        LexxyHydrationTarget target,
        LexxyContentContext context,
        CancellationToken cancellationToken = default);
}
