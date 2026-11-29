namespace Lexxy.Blazor.AspNetCore;

/// <summary>Represents HTML that has crossed the Lexxy server trust boundary.</summary>
public sealed class TrustedLexxyHtml
{
    internal TrustedLexxyHtml(string value) => Value = value;

    /// <summary>Gets the sanitized HTML fragment.</summary>
    public string Value { get; }

    /// <inheritdoc />
    public override string ToString() => Value;
}
