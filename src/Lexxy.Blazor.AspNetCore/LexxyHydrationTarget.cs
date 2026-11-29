namespace Lexxy.Blazor.AspNetCore;

/// <summary>Identifies the destination for authorized reference hydration.</summary>
public enum LexxyHydrationTarget
{
    /// <summary>HTML is returning to an editor.</summary>
    Editor,

    /// <summary>HTML is being prepared for trusted rendering.</summary>
    Rendering,
}
