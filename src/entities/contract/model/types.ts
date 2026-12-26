export interface BuyerDetails {
  address: string
  account: string
  bank: string
  mfo: string
  inn: string
  oked: string
}

export interface ProductItem {
  id: number
  name: string
  unit: string
  quantity: number
  /** Price per single unit of measure, excluding VAT. */
  amountWithoutVat: number | null
  vatRate: number
}

export interface LegacyProduct {
  id?: number
  name?: string
  unit?: string
  quantity?: number
  amountWithoutVat?: number | null
  amountWithVat?: number | null
  vatRate?: number
}

export interface ContractFormData {
  contractNumber: string
  contractDate: string
  buyerName: string
  buyerDirector: string
  buyer: BuyerDetails
  products: ProductItem[]
}

export interface CalculatedProduct extends ProductItem {
  netAmount: number
  vatAmount: number
  grossAmount: number
}

export interface ContractTotals {
  netAmount: number
  vatAmount: number
  grossAmount: number
}

export interface SubmittedContract {
  contractNumber: string
  contractDate: string
  buyerName: string
  buyerDirector: string
  buyer: BuyerDetails
  products: CalculatedProduct[]
  totals: ContractTotals
  savedPath?: string
}
