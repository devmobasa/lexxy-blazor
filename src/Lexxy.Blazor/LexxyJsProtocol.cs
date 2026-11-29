namespace Lexxy.Blazor;

internal static class LexxyJsProtocol
{
    internal const int Version = 2;
    internal const string ModulePath = "./_content/Lexxy.Blazor/lexxy-blazor.js";

    internal static class Operation
    {
        internal const string GetProtocolVersion = "getProtocolVersion";
        internal const string Create = "create";
        internal const string ClaimCreate = "claimCreate";
        internal const string CancelCreate = "cancelCreate";
        internal const string AttachDotNetReference = "attachDotNetReference";
        internal const string Reconfigure = "reconfigure";
        internal const string SetValueAndUpdateRuntime = "setValueAndUpdateRuntime";
        internal const string SetValue = "setValue";
        internal const string UpdateRuntime = "updateRuntime";
        internal const string Focus = "focus";
        internal const string ReadTextForTransfer = "readTextForTransfer";
        internal const string Undo = "undo";
        internal const string Redo = "redo";
        internal const string InsertText = "insertText";
        internal const string InsertHtml = "insertHtml";
        internal const string InsertEmbed = "insertEmbed";
        internal const string PrepareValue = "prepareValue";
        internal const string RetainPreparedValue = "retainPreparedValue";
        internal const string ReadPreparedValue = "readPreparedValue";
        internal const string ReadPreparedValueAsStream = "readPreparedValueAsStream";
        internal const string AcknowledgePreparedValue = "acknowledgePreparedValue";
        internal const string ReleasePreparedValue = "releasePreparedValue";
        internal const string Dispose = "dispose";
    }
}
