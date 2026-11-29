using System.Net;
using System.Net.Http.Headers;
using System.Text.Json;
using Lexxy.Blazor.AspNetCore;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Routing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace Lexxy.Blazor.Tests;

public sealed class LexxyAttachmentEndpointTests
{
    [Fact]
    public async Task UploadDownloadAndDeleteUseAntiforgeryAndHostStorage()
    {
        var store = new RecordingAttachmentStore();
        await using var app = await CreateAppAsync(store);
        var client = app.GetTestClient();
        var antiforgery = await GetAntiforgeryAsync(client);

        using var upload = CreateUpload("image/png", [1, 2, 3, 4]);
        ApplyAntiforgery(upload, antiforgery);
        var uploadResponse = await client.SendAsync(upload, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.Created, uploadResponse.StatusCode);
        using var uploadJson = JsonDocument.Parse(await uploadResponse.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
        Assert.Equal("attachment_1", uploadJson.RootElement.GetProperty("reference").GetString());
        Assert.Equal("/_lexxy/attachments/attachment_1", uploadJson.RootElement.GetProperty("downloadUrl").GetString());
        Assert.Equal([1, 2, 3, 4], store.Content);
        Assert.Equal("sample.png", store.Upload?.FileName);

        var downloadResponse = await client.GetAsync(
            "/_lexxy/attachments/attachment_1",
            TestContext.Current.CancellationToken);
        Assert.Equal("nosniff", downloadResponse.Headers.GetValues("X-Content-Type-Options").Single());
        Assert.Equal(
            [1, 2, 3, 4],
            await downloadResponse.Content.ReadAsByteArrayAsync(TestContext.Current.CancellationToken));

        using var delete = new HttpRequestMessage(HttpMethod.Delete, "/_lexxy/attachments/attachment_1");
        ApplyAntiforgery(delete, antiforgery);
        var deleteResponse = await client.SendAsync(delete, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);
        Assert.Equal("attachment_1", store.DeletedReference);
    }

    [Fact]
    public async Task UploadDownloadUrlIncludesRequestPathBase()
    {
        var store = new RecordingAttachmentStore();
        await using var app = await CreateAppAsync(store, pathBase: "/tenant");
        var client = app.GetTestClient();
        var antiforgery = await GetAntiforgeryAsync(client, "/tenant");

        using var upload = CreateUpload("image/png", [1], pathBase: "/tenant");
        ApplyAntiforgery(upload, antiforgery);
        var response = await client.SendAsync(upload, TestContext.Current.CancellationToken);

        response.EnsureSuccessStatusCode();
        using var json = JsonDocument.Parse(
            await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
        Assert.Equal(
            "/tenant/_lexxy/attachments/attachment_1",
            json.RootElement.GetProperty("downloadUrl").GetString());
    }

    [Fact]
    public async Task DeferredPreviewStatusAndContentAreAuthorizedAndPathBaseAware()
    {
        var store = new RecordingAttachmentStore
        {
            StoredPreviewable = false,
            StoredPreview = new LexxyAttachmentPreview(
                LexxyAttachmentPreviewState.Pending,
                Width: 640,
                Height: 480),
        };
        await using var app = await CreateAppAsync(store, pathBase: "/tenant");
        var client = app.GetTestClient();
        var antiforgery = await GetAntiforgeryAsync(client, "/tenant");

        using var upload = CreateUpload("image/png", [1], pathBase: "/tenant");
        ApplyAntiforgery(upload, antiforgery);
        var uploadResponse = await client.SendAsync(upload, TestContext.Current.CancellationToken);

        uploadResponse.EnsureSuccessStatusCode();
        using var uploadJson = JsonDocument.Parse(
            await uploadResponse.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
        Assert.True(uploadJson.RootElement.GetProperty("pendingPreview").GetBoolean());
        Assert.True(uploadJson.RootElement.GetProperty("previewable").GetBoolean());
        Assert.Equal(640, uploadJson.RootElement.GetProperty("previewWidth").GetInt32());
        Assert.Equal(
            "/tenant/_lexxy/attachments/attachment_1/preview/status",
            uploadJson.RootElement.GetProperty("previewStatusUrl").GetString());

        var pendingResponse = await client.GetAsync(
            "/tenant/_lexxy/attachments/attachment_1/preview/status",
            TestContext.Current.CancellationToken);
        Assert.Equal(HttpStatusCode.Accepted, pendingResponse.StatusCode);
        Assert.Equal(TimeSpan.FromSeconds(2), pendingResponse.Headers.RetryAfter?.Delta);

        store.CurrentPreview = new LexxyAttachmentPreview(
            LexxyAttachmentPreviewState.Ready,
            Width: 640,
            Height: 480)
        {
            ContentType = "image/png",
        };
        var readyResponse = await client.GetAsync(
            "/tenant/_lexxy/attachments/attachment_1/preview/status",
            TestContext.Current.CancellationToken);
        readyResponse.EnsureSuccessStatusCode();
        using var readyJson = JsonDocument.Parse(
            await readyResponse.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
        Assert.Equal(
            "/tenant/_lexxy/attachments/attachment_1/preview",
            readyJson.RootElement.GetProperty("previewUrl").GetString());

        var previewResponse = await client.GetAsync(
            "/tenant/_lexxy/attachments/attachment_1/preview",
            TestContext.Current.CancellationToken);
        Assert.Equal("nosniff", previewResponse.Headers.GetValues("X-Content-Type-Options").Single());
        Assert.True(previewResponse.Headers.CacheControl?.Private);
        Assert.True(previewResponse.Headers.CacheControl?.NoStore);
        Assert.Equal([9, 8, 7], await previewResponse.Content.ReadAsByteArrayAsync(
            TestContext.Current.CancellationToken));
    }

    [Theory]
    [InlineData("text/html")]
    [InlineData("image/svg+xml")]
    public async Task ActivePreviewContentIsNeverServedInline(string contentType)
    {
        var store = new RecordingAttachmentStore
        {
            StoredPreview = new LexxyAttachmentPreview(LexxyAttachmentPreviewState.Ready),
            PreviewContentType = contentType,
        };
        await using var app = await CreateAppAsync(store);

        var response = await app.GetTestClient().GetAsync(
            "/_lexxy/attachments/attachment_1/preview",
            TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        Assert.True(store.PreviewContentDisposed);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("text/html")]
    [InlineData("image/svg+xml")]
    public async Task UnsafePreviewContentTypeIsNeverReportedReady(string? contentType)
    {
        var store = new RecordingAttachmentStore
        {
            StoredPreviewable = false,
            StoredPreview = new LexxyAttachmentPreview(LexxyAttachmentPreviewState.Ready)
            {
                ContentType = contentType,
            },
        };
        await using var app = await CreateAppAsync(store);

        var response = await app.GetTestClient().GetAsync(
            "/_lexxy/attachments/attachment_1/preview/status",
            TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task UploadDoesNotAdvertiseAnUnsafeReadyPreview()
    {
        var store = new RecordingAttachmentStore
        {
            StoredPreviewable = false,
            StoredPreview = new LexxyAttachmentPreview(LexxyAttachmentPreviewState.Ready)
            {
                ContentType = "image/svg+xml",
            },
        };
        await using var app = await CreateAppAsync(store);
        var client = app.GetTestClient();
        var antiforgery = await GetAntiforgeryAsync(client);
        using var upload = CreateUpload("image/png", [1]);
        ApplyAntiforgery(upload, antiforgery);

        var response = await client.SendAsync(upload, TestContext.Current.CancellationToken);
        response.EnsureSuccessStatusCode();
        using var json = JsonDocument.Parse(
            await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));

        Assert.Equal(JsonValueKind.Null, json.RootElement.GetProperty("previewUrl").ValueKind);
        Assert.False(json.RootElement.GetProperty("previewable").GetBoolean());
    }

    [Fact]
    public async Task UploadRejectsMissingAntiforgeryTokenBeforeStorage()
    {
        var store = new RecordingAttachmentStore();
        await using var app = await CreateAppAsync(store);
        var client = app.GetTestClient();
        using var upload = CreateUpload("image/png", [1]);

        var response = await client.SendAsync(upload, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Null(store.Upload);
    }

    [Fact]
    public async Task UploadRejectsDisallowedMimeTypeBeforeStorage()
    {
        var store = new RecordingAttachmentStore();
        await using var app = await CreateAppAsync(store);
        var client = app.GetTestClient();
        var antiforgery = await GetAntiforgeryAsync(client);
        using var upload = CreateUpload("text/html", [1]);
        ApplyAntiforgery(upload, antiforgery);

        var response = await client.SendAsync(upload, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.UnsupportedMediaType, response.StatusCode);
        Assert.Null(store.Upload);
    }

    [Fact]
    public async Task UploadRejectsDisallowedFilenameExtensionBeforeStorage()
    {
        var store = new RecordingAttachmentStore();
        await using var app = await CreateAppAsync(store);
        var client = app.GetTestClient();
        var antiforgery = await GetAntiforgeryAsync(client);
        using var upload = CreateUpload("image/png", [1], "payload.exe");
        ApplyAntiforgery(upload, antiforgery);

        var response = await client.SendAsync(upload, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.UnsupportedMediaType, response.StatusCode);
        Assert.Null(store.Upload);
    }

    [Fact]
    public async Task AttachmentEndpointsRequireAuthenticationByDefault()
    {
        var store = new RecordingAttachmentStore();
        await using var app = await CreateAppAsync(store, requireAuthenticatedUser: true);

        var response = await app.GetTestClient().GetAsync("/_lexxy/attachments/token", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public void MappingRequiresAHostStorageAdapter()
    {
        var builder = WebApplication.CreateBuilder();
        builder.Services.AddLexxyBlazor(options => options.RequireAuthenticatedUser = false);
        using var app = builder.Build();

        var exception = Assert.Throws<InvalidOperationException>(() => app.MapLexxyBlazor());

        Assert.Contains(nameof(ILexxyAttachmentStore), exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public void MappingAcceptsAScopedStorageAdapterWithoutResolvingIt()
    {
        var builder = WebApplication.CreateBuilder();
        // Mirror the Development container so resolving a scoped service from the
        // root provider fails the way it does under `dotnet run`.
        builder.Host.UseDefaultServiceProvider(static (_, options) =>
        {
            options.ValidateScopes = true;
            options.ValidateOnBuild = true;
        });
        builder.Services.AddLexxyBlazor(options => options.RequireAuthenticatedUser = false);
        builder.Services.AddScoped<ILexxyAttachmentStore>(_ => new RecordingAttachmentStore());
        using var app = builder.Build();

        app.MapLexxyBlazor();
    }

    private static async Task<WebApplication> CreateAppAsync(
        ILexxyAttachmentStore store,
        bool requireAuthenticatedUser = false,
        string? pathBase = null)
    {
        var builder = WebApplication.CreateBuilder();
        builder.WebHost.UseTestServer();
        builder.Services.AddLexxyBlazor(options =>
        {
            options.RequireAuthenticatedUser = requireAuthenticatedUser;
            options.MaxAttachmentBytes = 1024;
        });
        builder.Services.AddSingleton(store);
        if (store is ILexxyAttachmentPreviewStore previewStore)
        {
            builder.Services.AddSingleton(previewStore);
        }

        var app = builder.Build();
        if (pathBase is not null)
        {
            app.UsePathBase(pathBase);
        }

        app.MapLexxyBlazor();
        await app.StartAsync(TestContext.Current.CancellationToken);
        return app;
    }

    private static HttpRequestMessage CreateUpload(
        string contentType,
        byte[] content,
        string fileName = "sample.png",
        string pathBase = "")
    {
        var file = new ByteArrayContent(content);
        file.Headers.ContentType = MediaTypeHeaderValue.Parse(contentType);
        var form = new MultipartFormDataContent();
        form.Add(file, "file", fileName);
        return new HttpRequestMessage(HttpMethod.Post, $"{pathBase}/_lexxy/attachments") { Content = form };
    }

    private static async Task<AntiforgeryValues> GetAntiforgeryAsync(
        HttpClient client,
        string pathBase = "")
    {
        var response = await client.GetAsync(
            $"{pathBase}/_lexxy/attachments/token",
            TestContext.Current.CancellationToken);
        response.EnsureSuccessStatusCode();
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
        var cookies = response.Headers.GetValues("Set-Cookie")
            .Select(static value => value.Split(';', 2)[0]);
        return new AntiforgeryValues(
            json.RootElement.GetProperty("headerName").GetString()!,
            json.RootElement.GetProperty("requestToken").GetString()!,
            string.Join("; ", cookies));
    }

    private static void ApplyAntiforgery(HttpRequestMessage request, AntiforgeryValues antiforgery)
    {
        request.Headers.Add(antiforgery.HeaderName, antiforgery.RequestToken);
        request.Headers.Add("Cookie", antiforgery.Cookie);
    }

    private sealed record AntiforgeryValues(string HeaderName, string RequestToken, string Cookie);

    private sealed class RecordingAttachmentStore : ILexxyAttachmentStore, ILexxyAttachmentPreviewStore
    {
        public LexxyAttachmentPreview? StoredPreview { get; init; }

        public LexxyAttachmentPreview? CurrentPreview { get; set; }

        public string PreviewContentType { get; init; } = "image/png";

        public bool PreviewContentDisposed { get; private set; }

        public bool StoredPreviewable { get; init; } = true;

        public LexxyAttachmentUpload? Upload { get; private set; }

        public byte[] Content { get; private set; } = [];

        public string? DeletedReference { get; private set; }

        public async ValueTask<LexxyStoredAttachment> StoreAsync(
            LexxyAttachmentUpload upload,
            LexxyContentContext context,
            CancellationToken cancellationToken = default)
        {
            Upload = upload;
            using var memory = new MemoryStream();
            await upload.Content.CopyToAsync(memory, cancellationToken);
            Content = memory.ToArray();
            return new LexxyStoredAttachment(
                "attachment_1",
                upload.FileName,
                upload.ContentType,
                upload.ByteLength,
                Previewable: StoredPreviewable)
            {
                Preview = StoredPreview,
            };
        }

        public ValueTask<LexxyAttachmentContent?> OpenReadAsync(
            string reference,
            LexxyContentContext context,
            CancellationToken cancellationToken = default) =>
            ValueTask.FromResult<LexxyAttachmentContent?>(new(
                new MemoryStream(Content, writable: false),
                "sample.png",
                "image/png",
                Inline: true));

        public ValueTask DeleteAsync(
            string reference,
            LexxyContentContext context,
            CancellationToken cancellationToken = default)
        {
            DeletedReference = reference;
            return ValueTask.CompletedTask;
        }

        public ValueTask<LexxyAttachmentPreview?> GetPreviewAsync(
            string reference,
            LexxyContentContext context,
            CancellationToken cancellationToken = default) =>
            ValueTask.FromResult(CurrentPreview ?? StoredPreview);

        public ValueTask<LexxyAttachmentContent?> OpenPreviewAsync(
            string reference,
            LexxyContentContext context,
            CancellationToken cancellationToken = default) =>
            ValueTask.FromResult<LexxyAttachmentContent?>(new(
                new RecordingMemoryStream([9, 8, 7], () => PreviewContentDisposed = true),
                "sample-preview.png",
                PreviewContentType,
                Inline: true));

        private sealed class RecordingMemoryStream(byte[] content, Action disposed) : MemoryStream(content, writable: false)
        {
            protected override void Dispose(bool disposing)
            {
                base.Dispose(disposing);
                if (disposing)
                {
                    disposed();
                }
            }
        }
    }
}
