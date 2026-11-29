using Lexxy.Blazor.Samples.Auto.Components;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents()
    .AddInteractiveWebAssemblyComponents();
builder.Services.AddHttpContextAccessor();

var app = builder.Build();

if (Environment.GetEnvironmentVariable("LEXXY_STRICT_CSP") == "1")
{
    app.Use(async (context, next) =>
    {
        var nonce = Convert.ToBase64String(System.Security.Cryptography.RandomNumberGenerator.GetBytes(16));
        context.Items["LexxyCspNonce"] = nonce;
        context.Response.Headers.ContentSecurityPolicy =
            "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; " +
            $"script-src 'self' 'wasm-unsafe-eval' 'nonce-{nonce}'; style-src-elem 'self'; style-src-attr 'unsafe-inline'; " +
            "img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self'; " +
            "connect-src 'self' ws: wss:; worker-src 'self' blob:; form-action 'self'";
        await next();
    });
}

if (!app.Environment.IsDevelopment())
{
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseAntiforgery();
app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode()
    .AddInteractiveWebAssemblyRenderMode()
    .AddAdditionalAssemblies(typeof(Lexxy.Blazor.Samples.WebAssembly.Client._Imports).Assembly);

app.Run();
