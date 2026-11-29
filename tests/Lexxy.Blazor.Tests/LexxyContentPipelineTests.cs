using System.Security.Claims;
using Lexxy.Blazor.AspNetCore;
using Microsoft.Extensions.DependencyInjection;

namespace Lexxy.Blazor.Tests;

public sealed partial class LexxyContentPipelineTests
{
    private static readonly LexxyContentContext Context = new(
        new ClaimsPrincipal(new ClaimsIdentity([new Claim(ClaimTypes.Name, "tester")], "test")),
        "tenant-a");

    [Fact]
    public async Task CanonicalizationRemovesExecutableMarkupAndPreservesEditorStructure()
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var canonical = await pipeline.CanonicalizeAsync(
            "<p onclick=\"attack()\">Hello <strong>world</strong>" +
            "<script>alert(1)</script><a href=\"javascript:attack()\">link</a>" +
            "<img src=\"https://example.test/image.png\" onerror=\"attack()\"></p>",
            Context, TestContext.Current.CancellationToken);

        Assert.Contains("<p>Hello <strong>world</strong>", canonical, StringComparison.Ordinal);
        Assert.Contains("https://example.test/image.png", canonical, StringComparison.Ordinal);
        Assert.DoesNotContain("script", canonical, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("onclick", canonical, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("onerror", canonical, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("javascript:", canonical, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task CanonicalizationPreservesVersionedNeutralReferences()
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var html = "<p>Hello <lexxy-attachment data-lexxy-version=\"1\" " +
            "data-kind=\"mention\" data-reference=\"opaque\"></lexxy-attachment></p>";

        var canonical = await pipeline.CanonicalizeAsync(html, Context, TestContext.Current.CancellationToken);

        Assert.Contains("<lexxy-attachment", canonical, StringComparison.Ordinal);
        Assert.Contains("data-reference=\"opaque\"", canonical, StringComparison.Ordinal);
        Assert.Equal(1, LexxyContentSchema.CurrentVersion);
    }

    [Fact]
    public async Task CanonicalizationRewritesEditorAttachmentAndStripsTransientPresentation()
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var html = "<lexxy-attachment sgid=\"attachment_1\" url=\"https://temporary.test/file\" " +
            "content-type=\"image/png\" filename=\"photo.png\" presentation=\"gallery\" " +
            "pending-preview=\"true\" preview-status-url=\"/_lexxy/attachments/attachment_1/preview/status\">" +
            "</lexxy-attachment>";

        var canonical = await pipeline.CanonicalizeAsync(
            html,
            Context,
            TestContext.Current.CancellationToken);

        Assert.Equal(
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"image\" data-reference=\"attachment_1\"></lexxy-attachment>",
            canonical);
    }

    [Fact]
    public async Task CanonicalizationPreservesOrderedDuplicateStructuredInsertions()
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var html = "<lexxy-attachment sgid=\"person-1\" content-type=\"application/vnd.lexxy.person\">One</lexxy-attachment>" +
            "<lexxy-attachment sgid=\"team-2\" content-type=\"application/vnd.lexxy.team\">Team</lexxy-attachment>" +
            "<lexxy-attachment sgid=\"person-1\" content-type=\"application/vnd.lexxy.person\">One again</lexxy-attachment>";

        var canonical = await pipeline.CanonicalizeAsync(html, Context, TestContext.Current.CancellationToken);

        Assert.Equal(
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"person\" data-reference=\"person-1\"></lexxy-attachment>" +
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"team\" data-reference=\"team-2\"></lexxy-attachment>" +
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"person\" data-reference=\"person-1\"></lexxy-attachment>",
            canonical);
    }

    [Theory]
    [InlineData("2", "mention")]
    [InlineData("1", "Bad/Kind")]
    [InlineData("1", "_person")]
    [InlineData("1", "-person")]
    public async Task CanonicalizationRejectsTamperedStructuredMetadata(string version, string kind)
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        await Assert.ThrowsAsync<InvalidOperationException>(
            async () => await pipeline.CanonicalizeAsync(
                $"<lexxy-attachment data-lexxy-version=\"{version}\" data-kind=\"{kind}\" data-reference=\"opaque\"></lexxy-attachment>",
                Context,
                TestContext.Current.CancellationToken));
    }

    [Fact]
    public async Task CanonicalizationPreservesUserAuthoredCaptions()
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        var html = "<lexxy-attachment sgid=\"attachment_1\" url=\"https://temporary.test/file\" " +
            "content-type=\"image/png\" filename=\"photo.png\" " +
            "caption=\"Team offsite &amp; launch party\"></lexxy-attachment>";

        var canonical = await pipeline.CanonicalizeAsync(html, Context, TestContext.Current.CancellationToken);

        Assert.Equal(
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"image\" data-reference=\"attachment_1\" " +
            "caption=\"Team offsite &amp; launch party\"></lexxy-attachment>",
            canonical);
    }

    [Fact]
    public async Task CanonicalizationPreservesUserAuthoredAlternativeText()
    {
        using var provider = CreateProvider(authorizer: new AllowAllAuthorizer());
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();
        const string html = "<lexxy-attachment sgid=\"attachment_1\" url=\"https://temporary.test/file\" " +
            "content-type=\"image/png\" filename=\"canoe.png\" alt=\"A red canoe &amp; lake\"></lexxy-attachment>";

        var canonical = await pipeline.CanonicalizeAsync(html, Context, TestContext.Current.CancellationToken);
        var recanonicalized = await pipeline.CanonicalizeAsync(canonical, Context, TestContext.Current.CancellationToken);
        var hydrated = await pipeline.HydrateAsync(canonical, Context, TestContext.Current.CancellationToken);
        var rendered = await pipeline.RenderAsync(canonical, Context, TestContext.Current.CancellationToken);

        Assert.Equal(
            "<lexxy-attachment data-lexxy-version=\"1\" data-kind=\"image\" data-reference=\"attachment_1\" " +
            "alt=\"A red canoe &amp; lake\"></lexxy-attachment>",
            canonical);
        Assert.Equal(canonical, recanonicalized);
        Assert.Equal(canonical, hydrated);
        Assert.Equal(canonical, rendered.Value);
    }

    [Fact]
    public void AddLexxyBlazorSupportsScopedHostResolversAndAuthorizers()
    {
        var services = new ServiceCollection();
        services.AddLogging();
        services.AddScoped<ILexxyReferenceResolver>(_ => new RecordingResolver("<p></p>"));
        services.AddScoped<ILexxyReferenceAuthorizer>(_ => new AllowAllAuthorizer());
        services.AddLexxyBlazor();

        using var provider = services.BuildServiceProvider(new ServiceProviderOptions
        {
            ValidateScopes = true,
            ValidateOnBuild = true,
        });
        using var scope = provider.CreateScope();

        Assert.NotNull(scope.ServiceProvider.GetRequiredService<ILexxyContentPipeline>());
    }

    [Fact]
    public async Task CanonicalizationRejectsUnauthorizedStructuredReference()
    {
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        await Assert.ThrowsAsync<UnauthorizedAccessException>(
            async () => await pipeline.CanonicalizeAsync(
                "<lexxy-attachment data-reference=\"not-authorized\" data-kind=\"file\"></lexxy-attachment>",
                Context,
                TestContext.Current.CancellationToken));
    }

    [Theory]
    [InlineData("")]
    [InlineData("<p><br></p>")]
    [InlineData("<!-- ignored -->")]
    public async Task CanonicalizationNormalizesBlankDocuments(string html)
    {
        using var provider = CreateProvider();
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        Assert.Equal(string.Empty, await pipeline.CanonicalizeAsync(html, Context, TestContext.Current.CancellationToken));
    }

    [Fact]
    public async Task HydrationUsesHostResolverAndSanitizesItsOutputAgain()
    {
        var resolver = new RecordingResolver(
            "<p>Hydrated<script>attack()</script><a href=\"javascript:attack()\">link</a></p>");
        using var provider = CreateProvider(resolver);
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var hydrated = await pipeline.HydrateAsync("<p>stored</p>", Context, TestContext.Current.CancellationToken);
        var rendered = await pipeline.RenderAsync("<p>stored</p>", Context, TestContext.Current.CancellationToken);

        Assert.Equal(
            [LexxyHydrationTarget.Editor, LexxyHydrationTarget.Rendering],
            resolver.Targets);
        Assert.Contains("Hydrated", hydrated, StringComparison.Ordinal);
        Assert.DoesNotContain("script", hydrated, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("javascript:", hydrated, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("Hydrated", rendered.Value, StringComparison.Ordinal);
        Assert.DoesNotContain("script", rendered.Value, StringComparison.OrdinalIgnoreCase);
        Assert.Empty(typeof(TrustedLexxyHtml).GetConstructors());
    }

    [Fact]
    public async Task PipelineRejectsDocumentsOverConfiguredUtf8Limit()
    {
        using var provider = CreateProvider(maxDocumentBytes: 4);
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            async () => await pipeline.CanonicalizeAsync("12345", Context, TestContext.Current.CancellationToken));

        Assert.Contains("5 UTF-8 bytes", exception.Message, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData(LexxyHydrationTarget.Editor)]
    [InlineData(LexxyHydrationTarget.Rendering)]
    public async Task OversizedCanonicalDocumentIsRejectedBeforeResolver(
        LexxyHydrationTarget target)
    {
        var resolver = new RecordingResolver("<p>resolved</p>");
        using var provider = CreateProvider(resolver, maxDocumentBytes: 4);
        var pipeline = provider.GetRequiredService<ILexxyContentPipeline>();

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
        {
            if (target == LexxyHydrationTarget.Editor)
            {
                await pipeline.HydrateAsync("12345", Context, TestContext.Current.CancellationToken);
            }
            else
            {
                await pipeline.RenderAsync("12345", Context, TestContext.Current.CancellationToken);
            }
        });

        Assert.Empty(resolver.Targets);
    }

    [Fact]
    public void AddLexxyBlazorRegistersTheDefaultTrustedPipeline()
    {
        using var provider = CreateProvider();

        Assert.NotNull(provider.GetRequiredService<ILexxyContentPipeline>());
        Assert.NotNull(provider.GetRequiredService<ILexxyReferenceResolver>());
        Assert.NotNull(provider.GetRequiredService<ILexxyReferenceAuthorizer>());
    }

    private static ServiceProvider CreateProvider(
        ILexxyReferenceResolver? resolver = null,
        int maxDocumentBytes = LexxyServerOptions.DefaultMaxDocumentBytes,
        ILexxyReferenceAuthorizer? authorizer = null)
    {
        var services = new ServiceCollection();
        if (resolver is not null)
        {
            services.AddSingleton(resolver);
        }

        if (authorizer is not null)
        {
            services.AddSingleton(authorizer);
        }

        services.AddLexxyBlazor(options => options.MaxDocumentBytes = maxDocumentBytes);
        return services.BuildServiceProvider();
    }

    private sealed class AllowAllAuthorizer : ILexxyReferenceAuthorizer
    {
        public ValueTask<bool> IsAuthorizedAsync(
            string reference,
            string kind,
            LexxyContentContext context,
            CancellationToken cancellationToken = default) =>
            ValueTask.FromResult(true);
    }

    private sealed class RecordingResolver(string result) : ILexxyReferenceResolver
    {
        public List<LexxyHydrationTarget> Targets { get; } = [];

        public ValueTask<string> HydrateAsync(
            string canonicalHtml,
            LexxyHydrationTarget target,
            LexxyContentContext context,
            CancellationToken cancellationToken = default)
        {
            Targets.Add(target);
            return ValueTask.FromResult(result);
        }
    }
}
