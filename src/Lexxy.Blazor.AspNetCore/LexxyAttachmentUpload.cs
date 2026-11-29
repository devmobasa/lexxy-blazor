namespace Lexxy.Blazor.AspNetCore;

/// <summary>Describes an untrusted attachment stream presented to host storage.</summary>
public sealed record LexxyAttachmentUpload(
    Stream Content,
    string FileName,
    string ContentType,
    long ByteLength);
