export type {
  BuyerDetails,
  CalculatedProduct,
  ContractFormData,
  ContractTotals,
  LegacyProduct,
  ProductItem,
  SubmittedContract,
} from './model/types'
export {
  DEFAULT_UNIT,
  DEFAULT_VAT_RATE,
  createEmptyBuyer,
  createEmptyContractForm,
  createEmptyProduct,
} from './model/defaults'
export {
  calculateProduct,
  calculateTotals,
  isProductComplete,
  normalizeLegacyProduct,
  validateContractForm,
} from './model/calculations'
