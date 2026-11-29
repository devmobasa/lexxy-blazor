using System.Globalization;
using System.Text;
using Microsoft.JSInterop;

namespace Lexxy.Blazor;

public partial class LexxyEditor
{
    private BrowserOptions CreateBrowserOptions(DocumentParameterState document)
    {
        var permittedTypes = PermittedAttachmentTypes?
            .Select(static type => type.Trim())
            .Where(static type => type.Length > 0)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToArray();

        var (editorClass, attributes) = NormalizeAdditionalAttributes();

        return new BrowserOptions
        {
            InitialValue = document.Value,
            Configuration = new BrowserConfiguration
            {
                EditorId = EditorId,
                EditorClass = JoinCssClasses(EditorClass, editorClass),
                Placeholder = Placeholder,
                AutoFocus = AutoFocus,
                Required = Required,
                Name = Name,
                TabIndex = TabIndex,
                AutoCapitalize = AutoCapitalize,
                RichText = RichText,
                Markdown = Markdown,
                MultiLine = MultiLine,
                Toolbar = Toolbar,
                ToolbarGroups = NormalizeToolbar(),
                Extensions = NormalizeJavaScriptExtensions(),
                Attachments = Attachments,
                AttachmentEndpoint = AttachmentEndpoint,
                PermittedAttachmentTypes = permittedTypes,
                Prompts = NormalizePrompts(),
                Embeds = EmbedProvider is not null,
                Attributes = attributes,
            },
            Runtime = new BrowserRuntime
            {
                AccessibleLabel = RequireBoundedText(AccessibleLabel, nameof(AccessibleLabel), 256),
                UpdateMode = UpdateMode switch
                {
                    LexxyUpdateMode.OnBlur => "onBlur",
                    LexxyUpdateMode.Debounced => "debounced",
                    LexxyUpdateMode.Explicit => "explicit",
                    _ => throw new InvalidOperationException("Unsupported editor update mode."),
                },
                DebounceDelayMilliseconds = checked((int)DebounceDelay.TotalMilliseconds),
                DebounceMaximumWaitMilliseconds = checked((int)DebounceMaximumWait.TotalMilliseconds),
                StreamThresholdBytes = StreamThresholdBytes,
                MaximumDocumentBytes = MaximumDocumentBytes,
                DocumentGeneration = document.Generation,
                Disabled = Disabled,
                ReadOnly = ReadOnly,
            },
        };
    }

    private BrowserToolbarGroup[]? NormalizeToolbar()
    {
        if (ToolbarConfiguration is null)
        {
            return null;
        }

        if (!Toolbar)
        {
            return null;
        }

        if (ToolbarConfiguration.Groups.Count > 16)
        {
            throw new InvalidOperationException("A toolbar supports at most 16 groups.");
        }

        var commands = new HashSet<LexxyToolbarCommand>();
        return ToolbarConfiguration.Groups.Select((group, groupIndex) =>
        {
            if (group.Items.Count is 0 or > 32)
            {
                throw new InvalidOperationException($"Toolbar group {groupIndex + 1} must contain between 1 and 32 items.");
            }

            return new BrowserToolbarGroup(group.Items.Select(item =>
            {
                if (!Enum.IsDefined(item.Command) || !commands.Add(item.Command))
                {
                    throw new InvalidOperationException($"Toolbar command '{item.Command}' is invalid or duplicated.");
                }

                if (!Attachments && item.Command is LexxyToolbarCommand.Image or LexxyToolbarCommand.File)
                {
                    throw new InvalidOperationException($"Toolbar command '{item.Command}' requires Attachments=true.");
                }

                return new BrowserToolbarItem(
                    ToolbarCommandName(item.Command),
                    item.Label is null ? null : RequireBoundedText(item.Label, "Toolbar item label", 128));
            }).ToArray());
        }).ToArray();
    }

    private BrowserJavaScriptExtension[]? NormalizeJavaScriptExtensions()
    {
        if (JavaScriptExtensions is null or { Count: 0 })
        {
            return null;
        }

        if (JavaScriptExtensions.Count > 16)
        {
            throw new InvalidOperationException("An editor supports at most 16 JavaScript extensions.");
        }

        var identities = new HashSet<string>(StringComparer.Ordinal);
        return JavaScriptExtensions.Select(extension =>
        {
            if (!extension.ModulePath.StartsWith('/', StringComparison.Ordinal)
                || extension.ModulePath.StartsWith("//", StringComparison.Ordinal)
                || extension.ModulePath.Contains('?')
                || extension.ModulePath.Contains('#')
                || extension.ModulePath.Contains("..", StringComparison.Ordinal))
            {
                throw new InvalidOperationException("JavaScript extension module paths must be local root-relative paths.");
            }

            var export = RequireBoundedText(extension.FactoryExport, "JavaScript extension factory export", 128);
            if (!export.All(static character => char.IsAsciiLetterOrDigit(character) || character is '_' or '$'))
            {
                throw new InvalidOperationException("JavaScript extension factory exports must be identifiers.");
            }

            if (extension.ProtocolVersion != 1)
            {
                throw new InvalidOperationException("Only JavaScript extension protocol version 1 is supported.");
            }

            if (!identities.Add($"{extension.ModulePath}\0{export}"))
            {
                throw new InvalidOperationException("JavaScript extension module/factory pairs must be unique.");
            }

            if (extension.Options.Count > 64)
            {
                throw new InvalidOperationException("JavaScript extension options support at most 64 entries.");
            }

            foreach (var (key, value) in extension.Options)
            {
                _ = RequireBoundedText(key, "JavaScript extension option key", 128);
                if (value is { Length: > 2048 })
                {
                    throw new InvalidOperationException(
                        "JavaScript extension option values cannot exceed 2048 characters.");
                }
            }

            return new BrowserJavaScriptExtension(
                extension.ModulePath,
                export,
                extension.ProtocolVersion,
                extension.Options
                    .OrderBy(static pair => pair.Key, StringComparer.Ordinal)
                    .ToDictionary(static pair => pair.Key, static pair => pair.Value, StringComparer.Ordinal));
        }).ToArray();
    }

    private static string ToolbarCommandName(LexxyToolbarCommand command) => command switch
    {
        LexxyToolbarCommand.UnorderedList => "unordered-list",
        LexxyToolbarCommand.OrderedList => "ordered-list",
        LexxyToolbarCommand.FontSize => "font-size",
        LexxyToolbarCommand.FontFamily => "font-family",
        LexxyToolbarCommand.LineHeight => "line-height",
        _ => command.ToString().ToLowerInvariant(),
    };

    private BrowserPromptDefinition[]? NormalizePrompts()
    {
        if (Prompts is null or { Count: 0 })
        {
            return null;
        }

        var keys = new HashSet<string>(StringComparer.Ordinal);
        var triggers = new HashSet<string>(StringComparer.Ordinal);
        var normalized = new BrowserPromptDefinition[Prompts.Count];
        for (var index = 0; index < Prompts.Count; index++)
        {
            var prompt = Prompts[index] ?? throw new InvalidOperationException("Prompt definitions cannot contain null values.");
            var key = RequireBoundedText(prompt.Key, "Prompt key", 64);
            var trigger = RequireBoundedText(prompt.Trigger, $"Prompt '{key}' trigger", 8);
            if (!keys.Add(key))
            {
                throw new InvalidOperationException($"Prompt key '{key}' is duplicated.");
            }

            if (!triggers.Add(trigger))
            {
                throw new InvalidOperationException($"Prompt trigger '{trigger}' is duplicated.");
            }

            if (prompt.MaximumResults is < 1 or > 100)
            {
                throw new InvalidOperationException($"Prompt '{key}' MaximumResults must be between 1 and 100.");
            }

            if (!Enum.IsDefined(prompt.SourceMode))
            {
                throw new InvalidOperationException($"Prompt '{key}' has an unsupported SourceMode.");
            }

            if (!Enum.IsDefined(prompt.PositionRule))
            {
                throw new InvalidOperationException($"Prompt '{key}' has an unsupported PositionRule.");
            }

            if (!Enum.IsDefined(prompt.InsertionMode))
            {
                throw new InvalidOperationException($"Prompt '{key}' has an unsupported InsertionMode.");
            }

            if (prompt.MinimumQueryLength is < 0 or > 256)
            {
                throw new InvalidOperationException($"Prompt '{key}' MinimumQueryLength must be between 0 and 256.");
            }

            if (prompt.SourceMode is not LexxyPromptSourceMode.Inline && PromptProvider is null)
            {
                throw new InvalidOperationException($"Prompt '{key}' requires a PromptProvider.");
            }

            var items = NormalizePromptItems(key, prompt.Items, prompt.MaximumResults, prompt.InsertionMode);
            if (prompt.SourceMode is LexxyPromptSourceMode.Inline && items.Length == 0)
            {
                throw new InvalidOperationException($"Inline prompt '{key}' requires at least one item.");
            }

            var structuredKinds = prompt.StructuredKinds
                .Select((kind, kindIndex) => NormalizeEntityKind(
                    $"Prompt '{key}' structured kind {kindIndex + 1}",
                    kind))
                .Distinct(StringComparer.Ordinal)
                .ToArray();
            if (prompt.InsertionMode is LexxyPromptInsertionMode.Structured)
            {
                if (prompt.SourceMode is LexxyPromptSourceMode.Inline)
                {
                    structuredKinds = structuredKinds
                        .Concat(items.SelectMany(static item => item.StructuredInsertions)
                            .Select(static insertion => insertion.Kind))
                        .Distinct(StringComparer.Ordinal)
                        .ToArray();
                }
                else if (structuredKinds.Length == 0)
                {
                    throw new InvalidOperationException(
                        $"Provider-backed structured prompt '{key}' requires at least one StructuredKinds entry.");
                }
            }
            else if (structuredKinds.Length != 0)
            {
                throw new InvalidOperationException($"Text prompt '{key}' cannot declare StructuredKinds.");
            }

            normalized[index] = new BrowserPromptDefinition(
                key,
                trigger,
                prompt.SourceMode.ToString().ToLowerInvariant(),
                prompt.InsertionMode.ToString().ToLowerInvariant(),
                structuredKinds,
                items,
                prompt.SupportsSpacesInSearch,
                prompt.PositionRule is LexxyPromptPositionRule.Anywhere ? ".*" : null,
                RequireBoundedText(prompt.EmptyText, $"Prompt '{key}' empty text", 256),
                prompt.MinimumQueryLength,
                prompt.MaximumResults);
        }

        return normalized;
    }

    private static BrowserPromptItem[] NormalizePromptItems(
        string promptKey,
        IReadOnlyList<LexxyPromptItem> items,
        int maximumResults,
        LexxyPromptInsertionMode insertionMode,
        HashSet<string>? allowedStructuredKinds = null)
    {
        if (items.Count > maximumResults)
        {
            throw new InvalidOperationException($"Prompt '{promptKey}' contains more than MaximumResults items.");
        }

        var keys = new HashSet<string>(StringComparer.Ordinal);
        return items.Select(item =>
        {
            var key = RequireBoundedText(item.Key, $"Prompt '{promptKey}' item key", 128);
            if (!keys.Add(key))
            {
                throw new InvalidOperationException($"Prompt '{promptKey}' item key '{key}' is duplicated.");
            }

            var label = RequireBoundedText(item.Label, $"Prompt '{promptKey}' item label", 256);
            var structuredInsertions = item.StructuredInsertions.Select((insertion, insertionIndex) =>
                NormalizeStructuredInsertion(
                    $"Prompt '{promptKey}' item '{key}' insertion {insertionIndex + 1}",
                    insertion)).ToArray();

            if (insertionMode is LexxyPromptInsertionMode.Structured && structuredInsertions.Length == 0)
            {
                throw new InvalidOperationException($"Structured prompt '{promptKey}' item '{key}' requires at least one insertion.");
            }

            if (allowedStructuredKinds is not null
                && structuredInsertions.Any(insertion => !allowedStructuredKinds.Contains(insertion.Kind)))
            {
                throw new InvalidOperationException(
                    $"Structured prompt '{promptKey}' item '{key}' returned an undeclared entity kind.");
            }

            if (insertionMode is LexxyPromptInsertionMode.Text && structuredInsertions.Length != 0)
            {
                throw new InvalidOperationException($"Text prompt '{promptKey}' item '{key}' cannot contain structured insertions.");
            }

            return new BrowserPromptItem(
                key,
                label,
                RequireBoundedText(item.SearchText ?? label, $"Prompt '{promptKey}' item search text", 256),
                insertionMode is LexxyPromptInsertionMode.Text
                    ? RequireBoundedText(item.InsertionText, $"Prompt '{promptKey}' insertion text", 1024)
                    : string.Empty,
                structuredInsertions);
        }).ToArray();
    }

    private static BrowserStructuredInsertion NormalizeStructuredInsertion(
        string name,
        LexxyStructuredInsertion insertion)
    {
        var kind = NormalizeEntityKind(name, insertion.Kind);

        var accessibleText = RequireBoundedText(insertion.AccessibleText, $"{name} accessible text", 256);
        return new BrowserStructuredInsertion(
            kind,
            RequireBoundedText(insertion.Reference, $"{name} reference", 2048),
            accessibleText,
            RequireBoundedText(insertion.PresentationText ?? accessibleText, $"{name} presentation text", 256));
    }

    private static bool IsSafeEntityKind(string kind) =>
        kind[0] is >= 'a' and <= 'z' or >= '0' and <= '9'
        && kind.Skip(1).All(static character =>
            character is >= 'a' and <= 'z'
            or >= '0' and <= '9'
            or '-' or '_');

    private static string NormalizeEntityKind(string name, string? value)
    {
        var kind = RequireBoundedText(value, $"{name} kind", 64);
        if (!IsSafeEntityKind(kind))
        {
            throw new InvalidOperationException($"{name} kind contains unsupported characters.");
        }

        return kind;
    }

    private static string RequireBoundedText(string? value, string name, int maximumLength)
    {
        if (string.IsNullOrWhiteSpace(value) || value.Length > maximumLength)
        {
            throw new InvalidOperationException($"{name} must contain between 1 and {maximumLength} characters.");
        }

        return value;
    }

    private (string? EditorClass, Dictionary<string, string?> Attributes) NormalizeAdditionalAttributes()
    {
        var attributes = new Dictionary<string, string?>(StringComparer.OrdinalIgnoreCase);
        string? editorClass = null;

        if (AdditionalAttributes is null)
        {
            return (editorClass, attributes);
        }

        foreach (var (name, value) in AdditionalAttributes
            .OrderBy(static attribute => attribute.Key, StringComparer.OrdinalIgnoreCase)
            .ThenBy(static attribute => attribute.Key, StringComparer.Ordinal))
        {
            if (string.Equals(name, "class", StringComparison.OrdinalIgnoreCase))
            {
                editorClass = Convert.ToString(value, CultureInfo.InvariantCulture);
                continue;
            }

            attributes[name] = value switch
            {
                null => null,
                bool flag => flag ? string.Empty : null,
                _ => Convert.ToString(value, CultureInfo.InvariantCulture),
            };
        }

        return (editorClass, attributes);
    }

    private static async ValueTask<PreparedValue> ReadBrowserValueAsync(
        BrowserSession session,
        BrowserTransferLimits transferLimits,
        string? requestedToken,
        CancellationToken cancellationToken)
    {
        requestedToken ??= Guid.NewGuid().ToString("N");

        try
        {
            var preparation = await session.Module.InvokeAsync<PreparedValueMetadata>(
                LexxyJsProtocol.Operation.PrepareValue,
                cancellationToken,
                session.EditorHandle,
                requestedToken);

            if (!string.Equals(preparation.Token, requestedToken, StringComparison.Ordinal))
            {
                throw new InvalidOperationException("The browser returned an unexpected value snapshot token.");
            }

            if (preparation.ByteLength > transferLimits.MaximumDocumentBytes)
            {
                throw new InvalidOperationException(
                    $"The editor document is {preparation.ByteLength.ToString(CultureInfo.InvariantCulture)} UTF-8 bytes; " +
                    $"the configured maximum is {transferLimits.MaximumDocumentBytes.ToString(CultureInfo.InvariantCulture)} bytes.");
            }

            string html;
            if (preparation.RequiresStreaming
                || preparation.ByteLength >= transferLimits.StreamThresholdBytes)
            {
                var streamReference = await session.Module.InvokeAsync<IJSStreamReference>(
                    LexxyJsProtocol.Operation.ReadPreparedValueAsStream,
                    cancellationToken,
                    session.EditorHandle,
                    preparation.Token);
                await using (streamReference)
                {
                    html = await ReadStreamAsync(
                        streamReference,
                        transferLimits.MaximumDocumentBytes,
                        cancellationToken);
                }
            }
            else
            {
                html = await session.Module.InvokeAsync<string>(
                    LexxyJsProtocol.Operation.ReadPreparedValue,
                    cancellationToken,
                    session.EditorHandle,
                    preparation.Token);
                EnsureWithinMaximumSize(html, transferLimits.MaximumDocumentBytes);
            }

            return new PreparedValue(
                preparation.Token,
                LexxyHtml.NormalizeBlank(html),
                preparation.Revision,
                preparation.Sequence,
                preparation.DocumentGeneration,
                preparation.IsBlank);
        }
        catch
        {
            await ReleaseBrowserValueSnapshotAsync(session, requestedToken);
            throw;
        }
    }

    private static async ValueTask<PreparedValue> ReadAndReleaseBrowserValueAsync(
        BrowserSession session,
        BrowserTransferLimits transferLimits,
        string? requestedToken,
        CancellationToken cancellationToken)
    {
        var preparedValue = await ReadBrowserValueAsync(
            session,
            transferLimits,
            requestedToken,
            cancellationToken);
        try
        {
            return preparedValue;
        }
        finally
        {
            await ReleaseBrowserValueSnapshotAsync(session, preparedValue.Token);
        }
    }

    private static async ValueTask<string> ReadStreamAsync(
        IJSStreamReference streamReference,
        long maximumDocumentBytes,
        CancellationToken cancellationToken)
    {
        await using var stream = await streamReference.OpenReadStreamAsync(
            maximumDocumentBytes,
            cancellationToken);
        using var reader = new StreamReader(
            stream,
            Encoding.UTF8,
            detectEncodingFromByteOrderMarks: false,
            leaveOpen: true);
        return await reader.ReadToEndAsync(cancellationToken);
    }

    private static async ValueTask ReleaseBrowserValueSnapshotAsync(
        BrowserSession session,
        string token)
    {
        try
        {
            await session.Module.InvokeVoidAsync(
                LexxyJsProtocol.Operation.ReleasePreparedValue,
                session.EditorHandle,
                token);
        }
        catch (JSDisconnectedException)
        {
            // A disconnected circuit cannot acknowledge best-effort snapshot cleanup.
        }
        catch (JSException)
        {
            // Disposal clears all browser snapshots when targeted cleanup cannot run.
        }
        catch (ObjectDisposedException)
        {
            // The browser session was disposed concurrently and already cleared its snapshots.
        }
        catch (TaskCanceledException)
        {
            // Snapshot cleanup must not hide the operation's original cancellation.
        }
    }

    private async Task ApplySynchronizedValueAsync(
        PreparedValue preparedValue,
        DocumentParameterState requestedDocument)
    {
        var inheritedApplicationLease = _commitApplicationScope.Value;
        var applicationLease = await AcquireCommitApplicationLeaseAsync(
            inheritedApplicationLease,
            CancellationToken.None);
        _commitApplicationScope.Value = applicationLease;

        try
        {
            await ApplySynchronizedValueCoreAsync(preparedValue, requestedDocument);
        }
        finally
        {
            _commitApplicationScope.Value = inheritedApplicationLease;
            await ReleaseCommitApplicationLeaseAsync(applicationLease);
        }
    }

    private async Task ApplySynchronizedValueCoreAsync(
        PreparedValue preparedValue,
        DocumentParameterState requestedDocument)
    {
        if (_disposed || preparedValue.Sequence < _committedBrowserSequence)
        {
            return;
        }

        _committedBrowserSequence = preparedValue.Sequence;
        _lastObservedBrowserSequence = Math.Max(
            _lastObservedBrowserSequence,
            preparedValue.Sequence);
        _browserValue = preparedValue.Html;
        _canonicalCorrection = null;
        var hasNewerBrowserRevision = Revision > preparedValue.Revision;
        Revision = Math.Max(Revision, preparedValue.Revision);
        if (!hasNewerBrowserRevision)
        {
            IsBlank = preparedValue.IsBlank;
            IsDirty = false;
        }

        var isCurrentDocument = _desiredDocument?.Generation == requestedDocument.Generation;
        var requiresCanonicalCorrection = isCurrentDocument
            && (requestedDocument.RequiresCanonicalCorrection
                || !string.Equals(
                    requestedDocument.Value,
                    preparedValue.Html,
                    StringComparison.Ordinal));
        _appliedDocument = requiresCanonicalCorrection
            ? new DocumentParameterState(
                requestedDocument.Generation,
                preparedValue.Html,
                requestedDocument.DocumentKey,
                preparedValue.Html,
                RequiresCanonicalCorrection: false)
            : requestedDocument;

        if (isCurrentDocument)
        {
            Value = preparedValue.Html;
            LastError = null;

            if (requiresCanonicalCorrection)
            {
                _canonicalCorrection = new CanonicalCorrection(
                    requestedDocument.Generation,
                    requestedDocument.DocumentKey,
                    requestedDocument.SourceValue,
                    preparedValue.Html,
                    DeliveryCompleted: false,
                    DeliveryInProgress: false);
            }
        }

        if (_canonicalCorrection is { } correction)
        {
            _ = await DeliverCanonicalCorrectionCoreAsync(correction);
        }

        await RequestRenderAsync();
    }

    private async Task<bool> DeliverPendingCanonicalCorrectionAsync(
        DocumentParameterState synchronizedDocument)
    {
        if (!HasPendingCanonicalCorrection(synchronizedDocument))
        {
            return false;
        }

        var inheritedApplicationLease = _commitApplicationScope.Value;
        var applicationLease = await AcquireCommitApplicationLeaseAsync(
            inheritedApplicationLease,
            CancellationToken.None);
        _commitApplicationScope.Value = applicationLease;

        try
        {
            if (!HasPendingCanonicalCorrection(synchronizedDocument)
                || _canonicalCorrection is not { } correction)
            {
                return false;
            }

            return await DeliverCanonicalCorrectionCoreAsync(correction);
        }
        finally
        {
            _commitApplicationScope.Value = inheritedApplicationLease;
            await ReleaseCommitApplicationLeaseAsync(applicationLease);
        }
    }

    private bool HasPendingCanonicalCorrection(DocumentParameterState synchronizedDocument) =>
        !_disposed
        && _canonicalCorrection is
        {
            DeliveryCompleted: false,
            DeliveryInProgress: false,
        } correction
        && correction.SourceGeneration == synchronizedDocument.Generation
        && _desiredDocument?.Generation == correction.SourceGeneration
        && string.Equals(
            _desiredDocument.DocumentKey,
            correction.DocumentKey,
            StringComparison.Ordinal);

    private async Task<bool> DeliverCanonicalCorrectionCoreAsync(CanonicalCorrection correction)
    {
        if (_disposed
            || correction.DeliveryCompleted
            || correction.DeliveryInProgress
            || !ReferenceEquals(_canonicalCorrection, correction)
            || _desiredDocument?.Generation != correction.SourceGeneration)
        {
            return false;
        }

        var activeCorrection = correction with { DeliveryInProgress = true };
        _canonicalCorrection = activeCorrection;
        Value = correction.CanonicalValue;
        try
        {
            await ValueChanged.InvokeAsync(correction.CanonicalValue);
        }
        catch (Exception exception)
        {
            if (ReferenceEquals(_canonicalCorrection, activeCorrection))
            {
                _canonicalCorrection = correction;
            }

            _canonicalCorrectionDeliveryException = exception;
            throw;
        }

        if (ReferenceEquals(_canonicalCorrection, activeCorrection))
        {
            _canonicalCorrection = activeCorrection with
            {
                DeliveryCompleted = true,
                DeliveryInProgress = false,
            };
        }

        var deliveryIsCurrent = _desiredDocument?.Generation == correction.SourceGeneration;
        if (deliveryIsCurrent)
        {
            LastError = null;
        }

        return deliveryIsCurrent;
    }
}
