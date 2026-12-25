import { fromCents, toCents } from '@/shared/lib/money'
import { DEFAULT_UNIT, DEFAULT_VAT_RATE } from './defaults'
import type {
  CalculatedProduct,
  ContractTotals,
  LegacyProduct,
  ProductItem,
} from './types'

function clampVatRate(value: unknown): number {
  const num = Number(value)
  if (!Number.isFinite(num)) return 0
  return Math.min(100, Math.max(0, num))
}

function clampNonNegative(value: unknown): number {
  const num = Number(value)
  if (!Number.isFinite(num)) return 0
  return Math.max(0, num)
}

/**
 * Calculates totals for a single product line in integer minor units (tiyin)
 * to avoid floating-point rounding drift.
 * `amountWithoutVat` is the unit price; returned amounts cover the full quantity.
 */
export function calculateProduct(product: ProductItem): CalculatedProduct {
  const unitPrice = clampNonNegative(product.amountWithoutVat)
  const quantity = clampNonNegative(product.quantity)
  const rate = clampVatRate(product.vatRate)

  const unitPriceCents = toCents(unitPrice)
  const netCents = Math.round(unitPriceCents * quantity)
  const vatCents = Math.round((netCents * rate) / 100)
  const grossCents = netCents + vatCents

  return {
    ...product,
    netAmount: fromCents(netCents),
    vatAmount: fromCents(vatCents),
    grossAmount: fromCents(grossCents),
  }
}

export function calculateTotals(products: CalculatedProduct[]): ContractTotals {
  const sum = products.reduce(
    (acc, product) => {
      acc.netCents += toCents(product.netAmount)
      acc.vatCents += toCents(product.vatAmount)
      acc.grossCents += toCents(product.grossAmount)
      return acc
    },
    { netCents: 0, vatCents: 0, grossCents: 0 },
  )

  return {
    netAmount: fromCents(sum.netCents),
    vatAmount: fromCents(sum.vatCents),
    grossAmount: fromCents(sum.grossCents),
  }
}

/**
 * Returns true when all required fields of a product line are filled with valid values.
 */
export function isProductComplete(product: ProductItem): boolean {
  const hasName = product.name.trim().length > 0
  const hasUnit = product.unit.trim().length > 0
  const hasQuantity = Number.isFinite(product.quantity) && product.quantity > 0
  const hasPrice =
    product.amountWithoutVat !== null &&
    Number.isFinite(product.amountWithoutVat) &&
    product.amountWithoutVat > 0
  const hasVatRate =
    Number.isFinite(product.vatRate) && product.vatRate >= 0 && product.vatRate <= 100

  return hasName && hasUnit && hasQuantity && hasPrice && hasVatRate
}

/**
 * Converts a stored product (including legacy records with `amountWithVat`)
 * into the current `ProductItem` shape.
 */
export function normalizeLegacyProduct(product: LegacyProduct, id: number): ProductItem {
  const rate = clampVatRate(product.vatRate ?? DEFAULT_VAT_RATE)
  let net: number | null = null

  if (product.amountWithoutVat != null) {
    net = Number(product.amountWithoutVat)
  } else if (product.amountWithVat != null) {
    const grossCents = toCents(clampNonNegative(product.amountWithVat))
    const netCents = Math.round((grossCents * 100) / (100 + rate))
    net = fromCents(netCents)
  }

  return {
    id,
    name: product.name ?? '',
    unit: product.unit ?? DEFAULT_UNIT,
    quantity: clampNonNegative(product.quantity ?? 1),
    amountWithoutVat: net,
    vatRate: rate,
  }
}
