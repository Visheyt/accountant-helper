import { amountToWords } from '../lib/number-to-words'

export type PdfProduct = {
  name: string
  unit: string
  quantity: number
  vatRate: number
  netAmount: number
  vatAmount: number
  grossAmount: number
}

export type ContractPdfData = {
  contractNumber: string
  contractDate: string // YYYY-MM-DD из <input type="date">
  buyerName: string
  buyerDirector: string
  buyer: {
    address: string
    account: string
    bank: string
    mfo: string
    inn: string
    oked: string
  }
  products: PdfProduct[]
  totals: { netAmount: number; vatAmount: number; grossAmount: number }
}

// Реквизиты продавца — постоянные
const SELLER = {
  name: 'ООО "KARMANA BIZNES SERVIS"',
  director: 'Дадаходжаев Б.И.',
  address: 'г. Ташкент ул Х.Байкаро 36',
  account: '20208000004670905001',
  bank: 'Трастбанк Бош офиси',
  mfo: '00491',
  inn: '300687861',
  oked: '46730',
}

function parseDate(iso: string) {
  const [y, m, d] = iso.split('-')
  return { y, m, d }
}

function dateShort(iso: string): string {
  const { y, m, d } = parseDate(iso)
  return `${d}.${m}.${y}г.`
}

const money = (v: number) =>
  new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(v)

function goodsTable(data: ContractPdfData) {
  const th = (text: string) => ({ text, bold: true, alignment: 'center', fillColor: '#f0f0f0' })
  const right = (text: string) => ({ text, alignment: 'right' })

  const body: any[][] = [[
    th('№'), th('Наименование товара'), th('Ед. изм.'), th('Кол-во'), th('Цена'),
    th('Сумма'), th('Ставка НДС'), th('Сумма НДС'), th('Сумма с учётом НДС'),
  ]]

  data.products.forEach((p, i) => {
    const price = p.quantity > 0 ? p.netAmount / p.quantity : p.netAmount
    body.push([
      { text: String(i + 1), alignment: 'center' },
      p.name,
      { text: p.unit, alignment: 'center' },
      right(money(p.quantity)),
      right(money(price)),
      right(money(p.netAmount)),
      { text: `${p.vatRate}%`, alignment: 'center' },
      right(money(p.vatAmount)),
      right(money(p.grossAmount)),
    ])
  })

  body.push([
    { text: 'ИТОГО:', bold: true, colSpan: 5, alignment: 'right' }, {}, {}, {}, {},
    { ...right(money(data.totals.netAmount)), bold: true },
    '',
    { ...right(money(data.totals.vatAmount)), bold: true },
    { ...right(money(data.totals.grossAmount)), bold: true },
  ])

  return {
    table: {
      headerRows: 1,
      widths: [18, '*', 28, 30, 52, 58, 34, 50, 62],
      body,
    },
    fontSize: 8,
    margin: [0, 6, 0, 8],
  }
}

const BLANK = '_______________'
const orBlank = (value?: string) => (value && value.trim() ? value.trim() : BLANK)

function requisites(title: string, party: {
  name: string; address?: string; account?: string; bank?: string
  mfo?: string; inn?: string; oked?: string; director?: string
}) {
  const lines: any[] = [
    { text: party.name, bold: true, margin: [0, 0, 0, 4] },
    `Адрес: ${orBlank(party.address)}`,
    `Р/сч: ${orBlank(party.account)}`,
    `Банк: ${orBlank(party.bank)}`,
    `МФО: ${orBlank(party.mfo)}`,
    `ИНН: ${orBlank(party.inn)}`,
    `ОКЭД: ${orBlank(party.oked)}`,
    { text: 'Директор', margin: [0, 24, 0, 0] },
    { text: party.director?.trim() || ' ', margin: [0, 2, 0, 0] },
    { text: '______________________', margin: [0, 8, 0, 0] },
  ]

  return { stack: [{ text: title, bold: true, margin: [0, 0, 0, 4] }, ...lines] }
}

export async function generateContractPdf(data: ContractPdfData): Promise<void> {
  const pdfMakeModule: any = await import('pdfmake/build/pdfmake')
  const pdfFontsModule: any = await import('pdfmake/build/vfs_fonts')

  const pdfMake = pdfMakeModule.default ?? pdfMakeModule
  const fonts = pdfFontsModule.default ?? pdfFontsModule
  pdfMake.vfs = fonts.pdfMake?.vfs ?? fonts.vfs ?? fonts

  const num = data.contractNumber
  const shortDate = dateShort(data.contractDate)
  const totalWords = amountToWords(data.totals.grossAmount)
  const vatWords = amountToWords(data.totals.vatAmount)

  const h = (text: string) => ({ text, bold: true, alignment: 'center', margin: [0, 10, 0, 6] })
  const p = (text: string) => ({ text, alignment: 'justify', margin: [0, 0, 0, 4] })

  const content: any[] = [
    { text: 'ДОГОВОР', bold: true, fontSize: 14, alignment: 'center' },
    { text: 'КУПЛИ-ПРОДАЖИ', bold: true, fontSize: 14, alignment: 'center' },
    { text: `№${num}`, bold: true, alignment: 'center', margin: [0, 4, 0, 0] },
    {
      columns: [
        { text: 'г. Ташкент', alignment: 'left' },
        { text: `от ${shortDate}`, alignment: 'right' },
      ],
      margin: [0, 8, 0, 10],
    },

    p(
      `Настоящий договор заключили между собой Общество с ограниченной ответственностью ` +
      `${SELLER.name.replace('ООО ', '')} (далее именуется "Продавец") в лице директора общества ` +
      `${SELLER.director}, действующего на основании Устава, с одной стороны, и ${data.buyerName} ` +
      `(далее именуется "Покупатель") в лице директора ${orBlank(data.buyerDirector)}, действующего на ` +
      `основании Устава, с другой стороны.`,
    ),

    h('1. ПРЕДМЕТ ДОГОВОРА И ПОРЯДОК РАСЧЁТОВ'),
    p('1.1. Продавец продаёт, а Покупатель приобретает и оплачивает товары согласно спецификации и протоколу согласования цены, являющихся неотъемлемой частью настоящего Договора.'),
    goodsTable(data),
    p(`1.2. Общая сумма Договора: ${totalWords}.`),
    p(`В том числе НДС: ${vatWords}.`),
    p('1.3. Оплата за товар осуществляется перечислением денежных средств на банковский счёт Продавца в порядке 100% предоплаты. Срок оплаты — не позднее 30 рабочих дней с момента подписания настоящего Договора.'),
    p('1.4. Срок поставки (выборки Покупателем) товаров — не позднее 30 рабочих дней с момента поступления оплаты по Договору на банковский счёт Продавца.'),
    p('1.5. Поставка считается выполненной в день получения товара Покупателем на складе Продавца. При неполной оплате товары отпускаются в соответствии с суммой поступившей оплаты. Неполной является оплата, сумма которой не соответствует стоимости товаров на день платежа.'),

    h('2. ОБЯЗАТЕЛЬСТВА И ОТВЕТСТВЕННОСТЬ СТОРОН'),
    p('2.1. Продавец обязан произвести поставку товаров в соответствии со сроками и условиями данного Договора. Покупатель обязан произвести оплату, получить и вывезти товары со склада Продавца в соответствии со сроками и условиями данного Договора.'),
    p('2.2. За просрочку поставки или недопоставку товаров Продавец уплачивает Покупателю неустойку — пеню в размере 0,02% неисполненной части обязательства за каждый день просрочки. Общая сумма пени не должна превышать 20% стоимости недопоставленных товаров.'),
    p('2.3. За отказ или уклонение от оплаты товаров (в любой форме) Покупатель уплачивает штраф в размере 15% суммы, от уплаты которой он отказался или уклонился.'),
    p('2.4. За несвоевременную оплату поставки Покупатель уплачивает Продавцу пеню 0,4% суммы просроченного платежа за каждый день просрочки, но не более 50% суммы просрочки платежа.'),
    p('2.5. За невыборку товаров в установленный Договором срок Покупатель уплачивает Продавцу штраф в размере 5%, а по скоропортящимся товарам — в размере 10% стоимости невыбранных товаров.'),
    p('2.6. За неосновательное безакцептное списание средств со счёта виновная сторона уплачивает другой стороне штраф в размере 10% суммы, неосновательно списанной в безакцептном порядке.'),
    p('2.7. Независимо от уплаты неустойки (штрафа, пени) сторона, нарушившая договорные обязательства, возмещает другой стороне причинённые в результате этого убытки, состав которых определяется законодательством Республики Узбекистан. Уплата неустойки и возмещение убытков не освобождают стороны от исполнения ими своих обязательств в натуре.'),
    p('2.8. Сторона, допустившая неисполнение или ненадлежащее исполнение своих обязательств по Договору, освобождается от ответственности в случаях форс-мажора, определяемого гражданским законодательством Республики Узбекистан.'),

    h('3. ПОРЯДОК РАЗРЕШЕНИЯ СПОРОВ'),
    p('3.1. При толковании текста настоящего Договора применяются правовые нормы и правила, действующие по месту его заключения.'),
    p('3.2. Споры, возникающие из данного Договора или в связи с ним, Стороны будут стремиться разрешать путём переговоров на основе доброй воли, конструктивного подхода, взаимного уважения прав и интересов друг друга. При невозможности достижения согласия споры подлежат разрешению в соответствии с законодательством Республики Узбекистан в Экономическом суде города Ташкента.'),

    h('4. ДЕЙСТВИЕ ДОГОВОРА'),
    p('4.1. Настоящий Договор вступает в силу со дня подписания и действует до исполнения сторонами обязательств по настоящему Договору.'),
    p('4.2. Изменения и дополнения к настоящему Договору действительны при условии, что они составлены в письменном виде и подписаны уполномоченными на то представителями Сторон.'),
    p('4.3. Со дня вступления Договора в силу все предыдущие переговоры и переписка теряют силу.'),
    p('Договор составлен в двух подлинных экземплярах на русском языке. Все экземпляры имеют одинаковую юридическую силу.'),

    // Спецификация
    {
      unbreakable: true,
      margin: [0, 16, 0, 0],
      stack: [
        { text: 'СПЕЦИФИКАЦИЯ №1', bold: true, alignment: 'center', margin: [0, 0, 0, 2] },
        { text: `к договору №${num} от ${shortDate}`, alignment: 'center' },
        goodsTable(data),
        p(`Общая сумма Договора: ${totalWords}.`),
        p(`В том числе НДС: ${vatWords}.`),
      ],
    },

    // Протокол
    {
      unbreakable: true,
      margin: [0, 16, 0, 0],
      stack: [
        { text: 'ПРОТОКОЛ', bold: true, alignment: 'center' },
        { text: 'согласования договорной цены', bold: true, alignment: 'center' },
        { text: `к договору №${num} от ${shortDate}`, alignment: 'center' },
        goodsTable(data),
        p(`Мы, нижеподписавшиеся, от лица ПОСТАВЩИКА ${SELLER.name} и от лица ПОКУПАТЕЛЯ ${data.buyerName} удостоверяем, что сторонами достигнуто соглашение о величине договорной цены за отпуск товара по вышеуказанным ценам.`),
        p('Настоящий протокол является основанием для проведения взаимных платежей и расчётов между Поставщиком и Покупателем.'),
      ],
    },

    // Реквизиты
    { text: 'РЕКВИЗИТЫ СТОРОН', bold: true, alignment: 'center', margin: [0, 16, 0, 10] },
    {
      columns: [
        requisites('ПРОДАВЕЦ', SELLER),
        requisites('ПОКУПАТЕЛЬ', {
          name: data.buyerName,
          director: data.buyerDirector,
          ...data.buyer,
        }),
      ],
      columnGap: 24,
      unbreakable: true,
    },
  ]

  const docDefinition = {
    pageSize: 'A4',
    pageMargins: [40, 40, 40, 40],
    defaultStyle: { font: 'Roboto', fontSize: 10, lineHeight: 1.15 },
    content,
  }

  pdfMake.createPdf(docDefinition).download(`Договор_${num}_${data.contractDate}.pdf`)
}
