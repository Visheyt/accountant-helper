import { toCents } from '@/shared/lib/money'

const UNITS_M = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'] as const
const UNITS_F = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'] as const
const TEENS = [
  'десять',
  'одиннадцать',
  'двенадцать',
  'тринадцать',
  'четырнадцать',
  'пятнадцать',
  'шестнадцать',
  'семнадцать',
  'восемнадцать',
  'девятнадцать',
] as const
const TENS = [
  '',
  '',
  'двадцать',
  'тридцать',
  'сорок',
  'пятьдесят',
  'шестьдесят',
  'семьдесят',
  'восемьдесят',
  'девяносто',
] as const
const HUNDREDS = [
  '',
  'сто',
  'двести',
  'триста',
  'четыреста',
  'пятьсот',
  'шестьсот',
  'семьсот',
  'восемьсот',
  'девятьсот',
] as const

type WordForms = readonly [string, string, string]

interface Scale {
  forms: WordForms
  female: boolean
}

const SCALES: readonly Scale[] = [
  { forms: ['', '', ''], female: false },
  { forms: ['тысяча', 'тысячи', 'тысяч'], female: true },
  { forms: ['миллион', 'миллиона', 'миллионов'], female: false },
  { forms: ['миллиард', 'миллиарда', 'миллиардов'], female: false },
  { forms: ['триллион', 'триллиона', 'триллионов'], female: false },
]

function plural(n: number, forms: WordForms): string {
  const m100 = n % 100
  const m10 = n % 10
  if (m100 > 10 && m100 < 20) return forms[2]
  if (m10 === 1) return forms[0]
  if (m10 >= 2 && m10 <= 4) return forms[1]
  return forms[2]
}

function tripletToWords(n: number, female: boolean): string[] {
  const words: string[] = []
  const h = Math.floor(n / 100)
  const t = Math.floor((n % 100) / 10)
  const u = n % 10

  const hundred = HUNDREDS[h]
  if (hundred) words.push(hundred)

  if (t === 1) {
    const teen = TEENS[u]
    if (teen) words.push(teen)
  } else {
    const ten = TENS[t]
    if (ten) words.push(ten)
    const unit = (female ? UNITS_F : UNITS_M)[u]
    if (unit) words.push(unit)
  }

  return words
}

export function numberToWords(value: number): string {
  let n = Math.floor(Math.max(0, value))
  if (n === 0) return 'ноль'

  const parts: string[] = []
  let scaleIndex = 0

  while (n > 0) {
    const chunk = n % 1000
    const scale = SCALES[scaleIndex]
    if (chunk > 0 && scale) {
      const words = tripletToWords(chunk, scale.female)
      if (scaleIndex > 0) words.push(plural(chunk, scale.forms))
      parts.unshift(words.join(' '))
    }
    n = Math.floor(n / 1000)
    scaleIndex++
  }

  return parts.join(' ')
}

/** 46004000 -> "Сорок шесть миллионов четыре тысячи сум" (+ тийины, если есть) */
export function amountToWords(value: number): string {
  const cents = toCents(Math.max(0, value))
  const sums = Math.floor(cents / 100)
  const tiyin = cents % 100

  const words = `${numberToWords(sums)} сум`
  const result = tiyin > 0 ? `${words} ${String(tiyin).padStart(2, '0')} тийин` : words

  return result.charAt(0).toUpperCase() + result.slice(1)
}
