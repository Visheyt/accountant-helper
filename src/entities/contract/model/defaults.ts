import type { BuyerDetails, ContractFormData, ProductItem } from './types'

export const DEFAULT_UNIT = 'тн'
export const DEFAULT_VAT_RATE = 6

export function createEmptyBuyer(): BuyerDetails {
  return {
    address: '',
    account: '',
    bank: '',
    mfo: '',
    inn: '',
    oked: '',
  }
}

export function createEmptyProduct(id: number): ProductItem {
  return {
    id,
    name: '',
    unit: DEFAULT_UNIT,
    quantity: 1,
    amountWithoutVat: null,
    vatRate: DEFAULT_VAT_RATE,
  }
}

export function createEmptyContractForm(): ContractFormData {
  return {
    contractNumber: '',
    contractDate: '',
    buyerName: '',
    buyerDirector: '',
    buyer: createEmptyBuyer(),
    products: [createEmptyProduct(1)],
  }
}
