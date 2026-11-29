export const lexxyExtensionProtocolVersion = 1

export function createProbeExtension(context) {
  context.editorElement.dataset.extensionOption = context.options.marker
  context.registerCleanup(() => {
    globalThis.lexxyExtensionCleanupCount = (globalThis.lexxyExtensionCleanupCount ?? 0) + 1
  })
}
