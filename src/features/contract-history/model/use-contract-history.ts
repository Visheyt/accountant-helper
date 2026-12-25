import { ref } from 'vue'
import type { ContractFormData } from '@/entities/contract'
import { HISTORY_LIMIT, loadHistory, persistHistory } from './storage'
import type { HistoryItem } from './types'

function createHistoryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function useContractHistory() {
  const history = ref<HistoryItem[]>(loadHistory())

  function addItem(formData: ContractFormData): void {
    const snapshot: ContractFormData = JSON.parse(JSON.stringify(formData))

    const rest = history.value.filter(
      (item) =>
        !(
          item.data.contractNumber === snapshot.contractNumber &&
          item.data.contractDate === snapshot.contractDate &&
          item.data.buyerName === snapshot.buyerName
        ),
    )

    history.value = [
      {
        id: createHistoryId(),
        createdAt: Date.now(),
        data: snapshot,
      },
      ...rest,
    ].slice(0, HISTORY_LIMIT)

    persistHistory(history.value)
  }

  function removeItem(id: string): void {
    history.value = history.value.filter((item) => item.id !== id)
    persistHistory(history.value)
  }

  function clearHistory(): void {
    if (!window.confirm('Очистить всю историю договоров?')) return
    history.value = []
    persistHistory(history.value)
  }

  return {
    history,
    addItem,
    removeItem,
    clearHistory,
  }
}
