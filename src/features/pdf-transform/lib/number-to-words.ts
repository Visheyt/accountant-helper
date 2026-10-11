const UNITS_M = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять']
const UNITS_F = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять']
const TEENS = [
  'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать',
  'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать',
]
const TENS = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто']
const HUNDREDS = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот']

const SCALES: { forms: [string, string, string]; female: boolean }[] = [
  { forms: ['', '', ''], female: false },
  { forms: ['тысяча', 'тысячи', 'тысяч'], female: true },
  { forms: ['миллион', 'миллиона', 'миллионов'], female: false },
  { forms: ['миллиард', 'миллиарда', 'миллиардов'], female: false },
  { forms: ['триллион', 'триллиона', 'триллионов'], female: false },
]

function plural(n: number, forms: [string, string, string]): string {
  const m100 = n % 100
  const m10 = n % 10
  if (m100 > 10 && m100 < 20) return forms[2]
  if (m10 === 1) return forms[0]
  if (m10 >= 2 && m10 <= 4) return forms[1]
  return forms[2]
}

function triplet(n: number, female: boolean): string[] {
  const words: string[] = []
  const h = Math.floor(n / 100)
  const t = Math.floor((n % 100) / 10)
  const u = n % 10

  if (h) words.push(HUNDREDS[h])
  if (t === 1) {
    words.push(TEENS[u])
  } else {
    if (t) words.push(TENS[t])
    if (u) words.push((female ? UNITS_F : UNITS_M)[u])
  }
  return words
}

export function numberToWords(value: number): string {
  let n = Math.floor(value)
  if (n === 0) return 'ноль'

  const parts: string[] = []
  let scale = 0

  while (n > 0) {
    const chunk = n % 1000
    if (chunk > 0) {
      const words = triplet(chunk, SCALES[scale].female)
      if (scale > 0) words.push(plural(chunk, SCALES[scale].forms))
      parts.unshift(words.join(' '))
    }
    n = Math.floor(n / 1000)
    scale++
  }

  return parts.join(' ')
}

/** 46004000 -> "Сорок шесть миллионов четыре тысячи сум" (+ тийины, если есть) */
export function amountToWords(value: number): string {
  const cents = Math.round(value * 100)
  const sums = Math.floor(cents / 100)
  const tiyin = cents % 100

  const words = `${numberToWords(sums)} сум`
  const result = tiyin > 0
    ? `${words} ${String(tiyin).padStart(2, '0')} тийин`
    : words

  return result.charAt(0).toUpperCase() + result.slice(1)
}
