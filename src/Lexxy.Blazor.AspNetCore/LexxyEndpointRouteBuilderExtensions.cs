using Lexxy.Blazor.AspNetCore;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Microsoft.AspNetCore.Routing;

/// <summary>Maps the generic Lexxy attachment transport.</summary>
public static class LexxyEndpointRouteBuilderExtensions
{
    private static readonly HashSet<string> SafeInlinePreviewContentTypes = new(
        ["image/avif", "image/gif", "image/jpeg", "image/png", "image/webp"],
        StringComparer.OrdinalIgnoreCase);

    /// <summary>Maps antiforgery, upload, download, and delete endpoints under the configured route prefix.</summary>
    public static IEndpointRouteBuilder MapLexxyBlazor(this IEndpointRouteBuilder endpoints)
    {
        ArgumentNullException.ThrowIfNull(endpoints);

        // Query registration without resolving: the store may be scoped, and the
        // endpoint route builder only exposes the root provider.
        var serviceChecker = endpoints.ServiceProvider.GetService<IServiceProviderIsService>();
        if (serviceChecker is not null && !serviceChecker.IsService(typeof(ILexxyAttachmentStore)))
        {
            throw new InvalidOperationException(
                "Register an ILexxyAttachmentStore before mapping Lexxy attachment endpoints.");
        }

        var options = endpoints.ServiceProvider.GetRequiredService<IOptions<LexxyServerOptions>>().Value;
        var attachmentRoute = $"{options.RoutePrefix}/attachments";
        var group = endpoints.MapGroup(attachmentRoute).WithTags("Lexxy");

        group.MapGet("/token", GetTokenAsync);
        group.MapPost(string.Empty, UploadAsync)
            .WithMetadata(new RequestSizeLimitAttribute(options.MaxAttachmentBytes + 1024 * 1024));
        group.MapGet("/{reference}", DownloadAsync);
        group.MapGet("/{reference}/preview/status", GetPreviewStatusAsync);
        group.MapGet("/{reference}/preview", DownloadPreviewAsync);
        group.MapDelete("/{reference}", DeleteAsync);

        return endpoints;
    }

    private static Task<IResult> GetTokenAsync(
        HttpContext httpContext,
        IAntiforgery antiforgery,
        IOptions<LexxyServerOptions> options)
    {
        if (!IsAuthorized(httpContext, options.Value))
        {
            return Task.FromResult(Results.Unauthorized());
        }

        var tokens = antiforgery.GetAndStoreTokens(httpContext);
        return Task.FromResult(Results.Json(new
        {
            requestToken = tokens.RequestToken,
            headerName = tokens.HeaderName ?? "RequestVerificationToken",
        }));
    }

    private static async Task<IResult> UploadAsync(
        HttpContext httpContext,
        IAntiforgery antiforgery,
        ILexxyAttachmentStore store,
        IServiceProvider services,
        ILexxyContentContextFactory contextFactory,
        IOptions<LexxyServerOptions> options)
    {
        if (!IsAuthorized(httpContext, options.Value))
        {
            return Results.Unauthorized();
        }

        var antiforgeryFailure = await ValidateAntiforgeryAsync(httpContext, antiforgery);
        if (antiforgeryFailure is not null)
        {
            return antiforgeryFailure;
        }

        if (!httpContext.Request.HasFormContentType)
        {
            return Problem(StatusCodes.Status415UnsupportedMediaType, "A multipart form upload is required.");
        }

        var form = await httpContext.Request.ReadFormAsync(httpContext.RequestAborted);
        if (form.Files.Count != 1 || form.Files.GetFile("file") is not { } file)
        {
            return Problem(StatusCodes.Status400BadRequest, "Exactly one attachment file is required.");
        }

        if (file.Length <= 0 || file.Length > options.Value.MaxAttachmentBytes)
        {
            return Problem(StatusCodes.Status413PayloadTooLarge, "The attachment size is outside the configured limit.");
        }

        var contentType = file.ContentType.Trim();
        if (!options.Value.AllowedAttachmentContentTypes.Contains(contentType))
        {
            return Problem(StatusCodes.Status415UnsupportedMediaType, "The attachment MIME type is not allowed.");
        }

        var fileName = Path.GetFileName(file.FileName.Replace('\\', '/')).Trim();
        if (fileName.Length is 0 or > 255 || fileName.Any(char.IsControl))
        {
            return Problem(StatusCodes.Status400BadRequest, "The attachment filename is invalid.");
        }

        if (!options.Value.AllowedAttachmentExtensions.Contains(Path.GetExtension(fileName)))
        {
            return Problem(StatusCodes.Status415UnsupportedMediaType, "The attachment filename extension is not allowed.");
        }

        var context = await contextFactory.CreateAsync(httpContext, httpContext.RequestAborted);
        await using var content = file.OpenReadStream();
        var stored = await store.StoreAsync(
            new LexxyAttachmentUpload(content, fileName, contentType, file.Length),
            context,
            httpContext.RequestAborted);
        if (!IsValidReference(stored.Reference))
        {
            throw new InvalidOperationException(
                "ILexxyAttachmentStore returned a reference that is not URL-safe.");
        }

        ValidatePreview(stored.Preview);

        var previewStore = services.GetService<ILexxyAttachmentPreviewStore>();
        if (stored.Preview is not null && previewStore is null)
        {
            throw new InvalidOperationException(
                "Register an ILexxyAttachmentPreviewStore when returning attachment preview metadata.");
        }

        var attachmentPath = httpContext.Request.PathBase.Add(
            $"{options.Value.RoutePrefix}/attachments/{Uri.EscapeDataString(stored.Reference)}");
        var previewPath = attachmentPath.Add("/preview");
        var previewStatusPath = previewPath.Add("/status");
        var readyPreviewIsSafe = stored.Preview?.State is LexxyAttachmentPreviewState.Ready
            && stored.Preview.ContentType is not null
            && SafeInlinePreviewContentTypes.Contains(stored.Preview.ContentType);
        var previewable = stored.Previewable
            || stored.Preview?.State is LexxyAttachmentPreviewState.Pending
            || readyPreviewIsSafe;

        return Results.Json(new
        {
            stored.Reference,
            stored.FileName,
            stored.ContentType,
            stored.ByteLength,
            Previewable = previewable,
            DownloadUrl = attachmentPath.Value,
            PendingPreview = stored.Preview?.State is LexxyAttachmentPreviewState.Pending,
            PreviewUrl = readyPreviewIsSafe
                ? previewPath.Value
                : null,
            PreviewStatusUrl = stored.Preview?.State is LexxyAttachmentPreviewState.Pending
                ? previewStatusPath.Value
                : null,
            PreviewWidth = stored.Preview?.Width,
            PreviewHeight = stored.Preview?.Height,
        }, statusCode: StatusCodes.Status201Created);
    }

    private static async Task<IResult> GetPreviewStatusAsync(
        string reference,
        HttpContext httpContext,
        ILexxyContentContextFactory contextFactory,
        IOptions<LexxyServerOptions> options)
    {
        if (!IsAuthorized(httpContext, options.Value))
        {
            return Results.Unauthorized();
        }

        if (!IsValidReference(reference)
            || httpContext.RequestServices.GetService<ILexxyAttachmentPreviewStore>() is not { } store)
        {
            return Results.NotFound();
        }

        var context = await contextFactory.CreateAsync(httpContext, httpContext.RequestAborted);
        var preview = await store.GetPreviewAsync(reference, context, httpContext.RequestAborted);
        if (preview is null)
        {
            return Results.NotFound();
        }

        ValidatePreview(preview);
        if (preview.State is LexxyAttachmentPreviewState.Pending)
        {
            httpContext.Response.Headers.RetryAfter = "2";
            return Results.Json(new { State = "pending" }, statusCode: StatusCodes.Status202Accepted);
        }

        if (preview.State is not LexxyAttachmentPreviewState.Ready)
        {
            return Results.NotFound();
        }

        if (preview.ContentType is null
            || !SafeInlinePreviewContentTypes.Contains(preview.ContentType))
        {
            return Results.NotFound();
        }

        var previewUrl = httpContext.Request.PathBase.Add(
            $"{options.Value.RoutePrefix}/attachments/{Uri.EscapeDataString(reference)}/preview").Value;
        return Results.Json(new
        {
            State = "ready",
            PreviewUrl = previewUrl,
            preview.Width,
            preview.Height,
        });
    }

    private static async Task<IResult> DownloadPreviewAsync(
        string reference,
        HttpContext httpContext,
        ILexxyContentContextFactory contextFactory,
        IOptions<LexxyServerOptions> options)
    {
        if (!IsAuthorized(httpContext, options.Value))
        {
            return Results.Unauthorized();
        }

        if (!IsValidReference(reference)
            || httpContext.RequestServices.GetService<ILexxyAttachmentPreviewStore>() is not { } store)
        {
            return Results.NotFound();
        }

        var context = await contextFactory.CreateAsync(httpContext, httpContext.RequestAborted);
        var preview = await store.GetPreviewAsync(reference, context, httpContext.RequestAborted);
        if (preview?.State is not LexxyAttachmentPreviewState.Ready)
        {
            return Results.NotFound();
        }

        var content = await store.OpenPreviewAsync(reference, context, httpContext.RequestAborted);
        if (content is null)
        {
            return Results.NotFound();
        }

        if (!SafeInlinePreviewContentTypes.Contains(content.ContentType))
        {
            await content.Content.DisposeAsync();
            return Results.NotFound();
        }

        httpContext.Response.Headers.XContentTypeOptions = "nosniff";
        httpContext.Response.Headers.CacheControl = "private, no-store";
        return Results.Stream(
            content.Content,
            content.ContentType,
            fileDownloadName: null,
            enableRangeProcessing: true);
    }

    private static async Task<IResult> DownloadAsync(
        string reference,
        HttpContext httpContext,
        ILexxyAttachmentStore store,
        ILexxyContentContextFactory contextFactory,
        IOptions<LexxyServerOptions> options)
    {
        if (!IsAuthorized(httpContext, options.Value))
        {
            return Results.Unauthorized();
        }

        if (!IsValidReference(reference))
        {
            return Results.NotFound();
        }

        var context = await contextFactory.CreateAsync(httpContext, httpContext.RequestAborted);
        var attachment = await store.OpenReadAsync(reference, context, httpContext.RequestAborted);
        if (attachment is null)
        {
            return Results.NotFound();
        }

        httpContext.Response.Headers.XContentTypeOptions = "nosniff";

        return Results.Stream(
            attachment.Content,
            attachment.ContentType,
            fileDownloadName: attachment.Inline ? null : attachment.FileName,
            enableRangeProcessing: true);
    }

    private static async Task<IResult> DeleteAsync(
        string reference,
        HttpContext httpContext,
        IAntiforgery antiforgery,
        ILexxyAttachmentStore store,
        ILexxyContentContextFactory contextFactory,
        IOptions<LexxyServerOptions> options)
    {
        if (!IsAuthorized(httpContext, options.Value))
        {
            return Results.Unauthorized();
        }

        var antiforgeryFailure = await ValidateAntiforgeryAsync(httpContext, antiforgery);
        if (antiforgeryFailure is not null)
        {
            return antiforgeryFailure;
        }

        if (!IsValidReference(reference))
        {
            return Results.NotFound();
        }

        var context = await contextFactory.CreateAsync(httpContext, httpContext.RequestAborted);
        await store.DeleteAsync(reference, context, httpContext.RequestAborted);
        return Results.NoContent();
    }

    private static async Task<IResult?> ValidateAntiforgeryAsync(
        HttpContext httpContext,
        IAntiforgery antiforgery)
    {
        try
        {
            await antiforgery.ValidateRequestAsync(httpContext);
            return null;
        }
        catch (AntiforgeryValidationException)
        {
            return Problem(StatusCodes.Status400BadRequest, "The attachment request failed antiforgery validation.");
        }
    }

    private static bool IsAuthorized(HttpContext context, LexxyServerOptions options) =>
        !options.RequireAuthenticatedUser || context.User.Identity?.IsAuthenticated == true;

    private static bool IsValidReference(string reference) =>
        reference.Length is > 0 and <= 200
        && reference.All(static character =>
            char.IsAsciiLetterOrDigit(character) || character is '_' or '-');

    private static void ValidatePreview(LexxyAttachmentPreview? preview)
    {
        if (preview is null)
        {
            return;
        }

        if (!Enum.IsDefined(preview.State)
            || preview.Width is <= 0 or > 100_000
            || preview.Height is <= 0 or > 100_000
            || preview.Width.HasValue != preview.Height.HasValue)
        {
            throw new InvalidOperationException(
                "Attachment preview dimensions must be positive and supplied together.");
        }
    }

    private static IResult Problem(int statusCode, string detail) =>
        Results.Problem(statusCode: statusCode, detail: detail);
}
