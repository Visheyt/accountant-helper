import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces'
import { formatDateWithSuffix, formatMoney, formatQuantity } from '@/shared/lib/format'
import { amountToWords } from '../lib/number-to-words'
import { SELLER } from './seller'
import type { ContractPdfData, PartyRequisites } from './types'

const BLANK = '_______________'

function orBlank(value?: string): string {
  const trimmed = value?.trim()
  return trimmed ? trimmed : BLANK
}

function heading(text: string): Content {
  return { text, bold: true, alignment: 'center', margin: [0, 10, 0, 6] }
}

function paragraph(text: string): Content {
  return { text, alignment: 'justify', margin: [0, 0, 0, 4] }
}

function buildGoodsTable(data: ContractPdfData): Content {
  const headerCell = (text: string): TableCell => ({
    text,
    bold: true,
    alignment: 'center',
    fillColor: '#f0f0f0',
  })
  const rightCell = (text: string, bold = false): TableCell => ({
    text,
    alignment: 'right',
    bold,
  })

  const body: TableCell[][] = [
    [
      headerCell('№'),
      headerCell('Наименование товара'),
      headerCell('Ед. изм.'),
      headerCell('Кол-во'),
      headerCell('Цена'),
      headerCell('Сумма'),
      headerCell('Ставка НДС'),
      headerCell('Сумма НДС'),
      headerCell('Сумма с учётом НДС'),
    ],
  ]

  data.products.forEach((product, index) => {
    body.push([
      { text: String(index + 1), alignment: 'center' },
      product.name,
      { text: product.unit, alignment: 'center' },
      rightCell(formatQuantity(product.quantity)),
      rightCell(formatMoney(product.unitPrice)),
      rightCell(formatMoney(product.netAmount)),
      { text: `${product.vatRate}%`, alignment: 'center' },
      rightCell(formatMoney(product.vatAmount)),
      rightCell(formatMoney(product.grossAmount)),
    ])
  })

  body.push([
    { text: 'ИТОГО:', bold: true, colSpan: 5, alignment: 'right' },
    {},
    {},
    {},
    {},
    rightCell(formatMoney(data.totals.netAmount), true),
    '',
    rightCell(formatMoney(data.totals.vatAmount), true),
    rightCell(formatMoney(data.totals.grossAmount), true),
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

function buildRequisitesBlock(title: string, party: PartyRequisites): Content {
  return {
    stack: [
      { text: title, bold: true, margin: [0, 0, 0, 4] },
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
    ],
  }
}

export function buildContractDocument(data: ContractPdfData): TDocumentDefinitions {
  const num = data.contractNumber
  const shortDate = formatDateWithSuffix(data.contractDate)
  const totalWords = amountToWords(data.totals.grossAmount)
  const vatWords = amountToWords(data.totals.vatAmount)

  const content: Content[] = [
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

    paragraph(
      `Настоящий договор заключили между собой Общество с ограниченной ответственностью ` +
        `${SELLER.name.replace('ООО ', '')} (далее именуется "Продавец") в лице директора общества ` +
        `${SELLER.director}, действующего на основании Устава, с одной стороны, и ${data.buyerName} ` +
        `(далее именуется "Покупатель") в лице директора ${orBlank(data.buyerDirector)}, действующего на ` +
        `основании Устава, с другой стороны.`,
    ),

    heading('1. ПРЕДМЕТ ДОГОВОРА И ПОРЯДОК РАСЧЁТОВ'),
    paragraph(
      '1.1. Продавец продаёт, а Покупатель приобретает и оплачивает товары согласно спецификации и протоколу согласования цены, являющихся неотъемлемой частью настоящего Договора.',
    ),
    buildGoodsTable(data),
    paragraph(`1.2. Общая сумма Договора: ${totalWords}.`),
    paragraph(`В том числе НДС: ${vatWords}.`),
    paragraph(
      '1.3. Оплата за товар осуществляется перечислением денежных средств на банковский счёт Продавца в порядке 100% предоплаты. Срок оплаты — не позднее 30 рабочих дней с момента подписания настоящего Договора.',
    ),
    paragraph(
      '1.4. Срок поставки (выборки Покупателем) товаров — не позднее 30 рабочих дней с момента поступления оплаты по Договору на банковский счёт Продавца.',
    ),
    paragraph(
      '1.5. Поставка считается выполненной в день получения товара Покупателем на складе Продавца. При неполной оплате товары отпускаются в соответствии с суммой поступившей оплаты. Неполной является оплата, сумма которой не соответствует стоимости товаров на день платежа.',
    ),

    heading('2. ОБЯЗАТЕЛЬСТВА И ОТВЕТСТВЕННОСТЬ СТОРОН'),
    paragraph(
      '2.1. Продавец обязан произвести поставку товаров в соответствии со сроками и условиями данного Договора. Покупатель обязан произвести оплату, получить и вывезти товары со склада Продавца в соответствии со сроками и условиями данного Договора.',
    ),
    paragraph(
      '2.2. За просрочку поставки или недопоставку товаров Продавец уплачивает Покупателю неустойку — пеню в размере 0,02% неисполненной части обязательства за каждый день просрочки. Общая сумма пени не должна превышать 20% стоимости недопоставленных товаров.',
    ),
    paragraph(
      '2.3. За отказ или уклонение от оплаты товаров (в любой форме) Покупатель уплачивает штраф в размере 15% суммы, от уплаты которой он отказался или уклонился.',
    ),
    paragraph(
      '2.4. За несвоевременную оплату поставки Покупатель уплачивает Продавцу пеню 0,4% суммы просроченного платежа за каждый день просрочки, но не более 50% суммы просрочки платежа.',
    ),
    paragraph(
      '2.5. За невыборку товаров в установленный Договором срок Покупатель уплачивает Продавцу штраф в размере 5%, а по скоропортящимся товарам — в размере 10% стоимости невыбранных товаров.',
    ),
    paragraph(
      '2.6. За неосновательное безакцептное списание средств со счёта виновная сторона уплачивает другой стороне штраф в размере 10% суммы, неосновательно списанной в безакцептном порядке.',
    ),
    paragraph(
      '2.7. Независимо от уплаты неустойки (штрафа, пени) сторона, нарушившая договорные обязательства, возмещает другой стороне причинённые в результате этого убытки, состав которых определяется законодательством Республики Узбекистан. Уплата неустойки и возмещение убытков не освобождают стороны от исполнения ими своих обязательств в натуре.',
    ),
    paragraph(
      '2.8. Сторона, допустившая неисполнение или ненадлежащее исполнение своих обязательств по Договору, освобождается от ответственности в случаях форс-мажора, определяемого гражданским законодательством Республики Узбекистан.',
    ),

    heading('3. ПОРЯДОК РАЗРЕШЕНИЯ СПОРОВ'),
    paragraph(
      '3.1. При толковании текста настоящего Договора применяются правовые нормы и правила, действующие по месту его заключения.',
    ),
    paragraph(
      '3.2. Споры, возникающие из данного Договора или в связи с ним, Стороны будут стремиться разрешать путём переговоров на основе доброй воли, конструктивного подхода, взаимного уважения прав и интересов друг друга. При невозможности достижения согласия споры подлежат разрешению в соответствии с законодательством Республики Узбекистан в Экономическом суде города Ташкента.',
    ),

    heading('4. ДЕЙСТВИЕ ДОГОВОРА'),
    paragraph(
      '4.1. Настоящий Договор вступает в силу со дня подписания и действует до исполнения сторонами обязательств по настоящему Договору.',
    ),
    paragraph(
      '4.2. Изменения и дополнения к настоящему Договору действительны при условии, что они составлены в письменном виде и подписаны уполномоченными на то представителями Сторон.',
    ),
    paragraph(
      '4.3. Со дня вступления Договора в силу все предыдущие переговоры и переписка теряют силу.',
    ),
    paragraph(
      'Договор составлен в двух подлинных экземплярах на русском языке. Все экземпляры имеют одинаковую юридическую силу.',
    ),

    {
      unbreakable: true,
      margin: [0, 16, 0, 0],
      stack: [
        { text: 'СПЕЦИФИКАЦИЯ №1', bold: true, alignment: 'center', margin: [0, 0, 0, 2] },
        { text: `к договору №${num} от ${shortDate}`, alignment: 'center' },
        buildGoodsTable(data),
        paragraph(`Общая сумма Договора: ${totalWords}.`),
        paragraph(`В том числе НДС: ${vatWords}.`),
      ],
    },

    {
      unbreakable: true,
      margin: [0, 16, 0, 0],
      stack: [
        { text: 'ПРОТОКОЛ', bold: true, alignment: 'center' },
        { text: 'согласования договорной цены', bold: true, alignment: 'center' },
        { text: `к договору №${num} от ${shortDate}`, alignment: 'center' },
        buildGoodsTable(data),
        paragraph(
          `Мы, нижеподписавшиеся, от лица ПОСТАВЩИКА ${SELLER.name} и от лица ПОКУПАТЕЛЯ ${data.buyerName} удостоверяем, что сторонами достигнуто соглашение о величине договорной цены за отпуск товара по вышеуказанным ценам.`,
        ),
        paragraph(
          'Настоящий протокол является основанием для проведения взаимных платежей и расчётов между Поставщиком и Покупателем.',
        ),
      ],
    },

    { text: 'РЕКВИЗИТЫ СТОРОН', bold: true, alignment: 'center', margin: [0, 16, 0, 10] },
    {
      columns: [
        buildRequisitesBlock('ПРОДАВЕЦ', SELLER),
        buildRequisitesBlock('ПОКУПАТЕЛЬ', {
          name: data.buyerName,
          director: data.buyerDirector,
          ...data.buyer,
        }),
      ],
      columnGap: 24,
      unbreakable: true,
    },
  ]

  return {
    pageSize: 'A4',
    pageMargins: [40, 40, 40, 40],
    defaultStyle: { font: 'Roboto', fontSize: 10, lineHeight: 1.15 },
    content,
  }
}
