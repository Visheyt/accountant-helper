import type { BuyerDetails, ContractTotals } from '@/entities/contract'

export interface PdfProduct {
  name: string
  unit: string
  quantity: number
  unitPrice: number
  vatRate: number
  netAmount: number
  vatAmount: number
  grossAmount: number
}

export interface ContractPdfData {
  contractNumber: string
  /** ISO date string (YYYY-MM-DD) from `<input type="date">` */
  contractDate: string
  buyerName: string
  buyerDirector: string
  buyer: BuyerDetails
  products: PdfProduct[]
  totals: ContractTotals
}

export interface PartyRequisites extends Partial<BuyerDetails> {
  name: string
  director?: string
}
