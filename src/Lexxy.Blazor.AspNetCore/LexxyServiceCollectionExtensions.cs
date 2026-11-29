namespace Microsoft.Extensions.DependencyInjection;

using Lexxy.Blazor.AspNetCore;
using Microsoft.Extensions.DependencyInjection.Extensions;

/// <summary>
/// Registers the server-side Lexxy integration boundary.
/// </summary>
public static class LexxyServiceCollectionExtensions
{
    /// <summary>
    /// Adds the default Lexxy content pipeline and server options. Register an
    /// <see cref="ILexxyReferenceResolver"/> before calling this method to hydrate
    /// host-owned attachments, mentions, or embeds.
    /// </summary>
    public static IServiceCollection AddLexxyBlazor(
        this IServiceCollection services,
        Action<Lexxy.Blazor.AspNetCore.LexxyServerOptions>? configure = null)
    {
        ArgumentNullException.ThrowIfNull(services);

        var options = services
            .AddOptions<Lexxy.Blazor.AspNetCore.LexxyServerOptions>()
            .Validate(
                value => value.MaxDocumentBytes > 0,
                "MaxDocumentBytes must be greater than zero.")
            .Validate(
                value => value.MaxAttachmentBytes > 0,
                "MaxAttachmentBytes must be greater than zero.")
            .Validate(
                value => value.AllowedAttachmentContentTypes.Count > 0,
                "AllowedAttachmentContentTypes must contain at least one MIME type.")
            .Validate(
                value => value.AllowedAttachmentExtensions.Count > 0,
                "AllowedAttachmentExtensions must contain at least one filename extension.")
            .Validate(
                value => !string.IsNullOrWhiteSpace(value.RoutePrefix)
                    && value.RoutePrefix.StartsWith('/')
                    && value.RoutePrefix.Length > 1
                    && !value.RoutePrefix.EndsWith('/'),
                "RoutePrefix must start with '/', contain a path segment, and not end with '/'.")
            .Validate(
                value => value.RoutePrefix is null
                    || !value.RoutePrefix.Contains("//", StringComparison.Ordinal),
                "RoutePrefix cannot contain an empty path segment.")
            .ValidateOnStart();

        if (configure is not null)
        {
            options.Configure(configure);
        }

        // Scoped so host resolvers/authorizers can depend on per-request services
        // such as a DbContext without failing scope validation at startup.
        services.TryAddScoped<ILexxyReferenceResolver, DefaultLexxyReferenceResolver>();
        services.TryAddScoped<ILexxyReferenceAuthorizer, DefaultLexxyReferenceAuthorizer>();
        services.TryAddScoped<ILexxyContentContextFactory, DefaultLexxyContentContextFactory>();
        services.TryAddScoped<ILexxyContentPipeline, DefaultLexxyContentPipeline>();
        services.AddAntiforgery();

        return services;
    }
}
