export function toCents(value: number): number {
  return Math.round(value * 100 + Math.sign(value) * 1e-9)
}

export function fromCents(value: number): number {
  return value / 100
}
