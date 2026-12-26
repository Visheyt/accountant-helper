import { ref } from 'vue'
import { isTauri } from '@/shared/lib/platform'

const SAVE_DIR_STORAGE_KEY = 'contract-generator:save-dir'

function readSavedDirectory(): string {
  if (!isTauri()) return ''
  try {
    return localStorage.getItem(SAVE_DIR_STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

function persistSavedDirectory(dir: string): void {
  try {
    if (dir) {
      localStorage.setItem(SAVE_DIR_STORAGE_KEY, dir)
    } else {
      localStorage.removeItem(SAVE_DIR_STORAGE_KEY)
    }
  } catch (error) {
    console.warn('Не удалось сохранить путь к папке:', error)
  }
}

const isDesktop = isTauri()
const saveDirectory = ref<string>(readSavedDirectory())

export async function chooseSaveDirectory(): Promise<string | null> {
  if (!isDesktop) return null

  const { open } = await import('@tauri-apps/plugin-dialog')
  const selected = await open({
    directory: true,
    multiple: false,
    title: 'Выберите папку для сохранения договоров',
    defaultPath: saveDirectory.value || undefined,
  })

  if (typeof selected !== 'string' || !selected) {
    return null
  }

  saveDirectory.value = selected
  persistSavedDirectory(selected)
  return selected
}

export function clearSaveDirectory(): void {
  saveDirectory.value = ''
  persistSavedDirectory('')
}

export async function savePdfBytesToDirectory(
  directory: string,
  filename: string,
  bytes: Uint8Array,
): Promise<string> {
  const [{ join }, { writeFile }] = await Promise.all([
    import('@tauri-apps/api/path'),
    import('@tauri-apps/plugin-fs'),
  ])

  const fullPath = await join(directory, filename)
  await writeFile(fullPath, bytes)
  return fullPath
}

export function useSaveDirectory() {
  return {
    isDesktop,
    saveDirectory,
    chooseSaveDirectory,
    clearSaveDirectory,
  }
}
