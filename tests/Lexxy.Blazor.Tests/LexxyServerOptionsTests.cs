using Lexxy.Blazor.AspNetCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Lexxy.Blazor.Tests;

public sealed class LexxyServerOptionsTests
{
    [Fact]
    public void DefaultsAreSecureAndSuitableForGeneralUse()
    {
        var options = new LexxyServerOptions();

        Assert.Equal(1024 * 1024, LexxyServerOptions.DefaultMaxDocumentBytes);
        Assert.Equal(LexxyServerOptions.DefaultMaxDocumentBytes, options.MaxDocumentBytes);
        Assert.Equal(25L * 1024 * 1024, LexxyServerOptions.DefaultMaxAttachmentBytes);
        Assert.Equal(LexxyServerOptions.DefaultMaxAttachmentBytes, options.MaxAttachmentBytes);
        Assert.Contains("image/png", options.AllowedAttachmentContentTypes);
        Assert.Contains(".png", options.AllowedAttachmentExtensions);
        Assert.Equal("/_lexxy", options.RoutePrefix);
        Assert.True(options.RequireAuthenticatedUser);
    }

    [Fact]
    public void AddLexxyBlazorAppliesHostConfiguration()
    {
        var services = new ServiceCollection();
        services.AddLexxyBlazor(options =>
        {
            options.MaxDocumentBytes = 4096;
            options.RoutePrefix = "/editor";
            options.RequireAuthenticatedUser = false;
        });

        using var provider = services.BuildServiceProvider();
        var options = provider.GetRequiredService<IOptions<LexxyServerOptions>>().Value;

        Assert.Equal(4096, options.MaxDocumentBytes);
        Assert.Equal("/editor", options.RoutePrefix);
        Assert.False(options.RequireAuthenticatedUser);
    }

    [Theory]
    [InlineData(0, "/_lexxy", "MaxDocumentBytes must be greater than zero.")]
    [InlineData(-1, "/_lexxy", "MaxDocumentBytes must be greater than zero.")]
    [InlineData(1024, "_lexxy", "RoutePrefix must start with '/', contain a path segment, and not end with '/'.")]
    [InlineData(1024, "/", "RoutePrefix must start with '/', contain a path segment, and not end with '/'.")]
    [InlineData(1024, "/_lexxy/", "RoutePrefix must start with '/', contain a path segment, and not end with '/'.")]
    [InlineData(1024, "/api//lexxy", "RoutePrefix cannot contain an empty path segment.")]
    public void AddLexxyBlazorRejectsInvalidConfiguration(
        int maxDocumentBytes,
        string routePrefix,
        string expectedFailure)
    {
        var services = new ServiceCollection();
        services.AddLexxyBlazor(options =>
        {
            options.MaxDocumentBytes = maxDocumentBytes;
            options.RoutePrefix = routePrefix;
        });

        using var provider = services.BuildServiceProvider();

        var exception = Assert.Throws<OptionsValidationException>(
            () => provider.GetRequiredService<IOptions<LexxyServerOptions>>().Value);

        Assert.Contains(expectedFailure, exception.Failures);
    }

    [Fact]
    public void AddLexxyBlazorRejectsNullServiceCollection()
    {
        IServiceCollection? services = null;

        Assert.Throws<ArgumentNullException>(() => services!.AddLexxyBlazor());
    }

    [Fact]
    public void AddLexxyBlazorRejectsInvalidAttachmentLimits()
    {
        var services = new ServiceCollection();
        services.AddLexxyBlazor(options => options.MaxAttachmentBytes = 0);
        using var provider = services.BuildServiceProvider();

        var exception = Assert.Throws<OptionsValidationException>(
            () => provider.GetRequiredService<IOptions<LexxyServerOptions>>().Value);

        Assert.Contains("MaxAttachmentBytes must be greater than zero.", exception.Failures);
    }

    [Fact]
    public void AddLexxyBlazorRejectsAnEmptyAttachmentMimeAllowlist()
    {
        var services = new ServiceCollection();
        services.AddLexxyBlazor(options => options.AllowedAttachmentContentTypes.Clear());
        using var provider = services.BuildServiceProvider();

        var exception = Assert.Throws<OptionsValidationException>(
            () => provider.GetRequiredService<IOptions<LexxyServerOptions>>().Value);

        Assert.Contains("AllowedAttachmentContentTypes must contain at least one MIME type.", exception.Failures);
    }

    [Fact]
    public void AddLexxyBlazorRejectsAnEmptyAttachmentExtensionAllowlist()
    {
        var services = new ServiceCollection();
        services.AddLexxyBlazor(options => options.AllowedAttachmentExtensions.Clear());
        using var provider = services.BuildServiceProvider();

        var exception = Assert.Throws<OptionsValidationException>(
            () => provider.GetRequiredService<IOptions<LexxyServerOptions>>().Value);

        Assert.Contains("AllowedAttachmentExtensions must contain at least one filename extension.", exception.Failures);
    }
}
