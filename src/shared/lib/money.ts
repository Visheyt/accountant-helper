/** Convert a currency amount to integer minor units (tiyin/kopecks). */
export function toCents(value: number): number {
  return Math.round(value * 100 + Math.sign(value) * 1e-9)
}

/** Convert integer minor units back to a floating-point currency amount. */
export function fromCents(value: number): number {
  return value / 100
}
