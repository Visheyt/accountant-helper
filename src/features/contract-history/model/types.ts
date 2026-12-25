import type { ContractFormData } from '@/entities/contract'

export interface HistoryItem {
  id: string
  createdAt: number
  data: ContractFormData
}
