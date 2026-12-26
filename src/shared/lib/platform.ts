/**
 * Returns true when running inside the Tauri v2 desktop shell.
 * Always false in regular web browsers.
 */
export function isTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}
