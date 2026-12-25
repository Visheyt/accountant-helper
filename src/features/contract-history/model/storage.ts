import type { HistoryItem } from './types'

export const HISTORY_STORAGE_KEY = 'contract-generator:history'
export const HISTORY_LIMIT = 50

function isValidHistoryItem(item: unknown): item is HistoryItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'string' &&
    'data' in item &&
    typeof item.data === 'object' &&
    item.data !== null
  )
}

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isValidHistoryItem).slice(0, HISTORY_LIMIT)
  } catch (error) {
    console.warn('Не удалось прочитать историю:', error)
    return []
  }
}

export function persistHistory(items: HistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    console.warn('Не удалось сохранить историю:', error)
  }
}
