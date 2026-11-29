namespace Lexxy.Blazor.AspNetCore;

/// <summary>Describes an authorized attachment download from host storage.</summary>
public sealed record LexxyAttachmentContent(
    Stream Content,
    string FileName,
    string ContentType,
    bool Inline = false);
