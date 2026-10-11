<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { generateContractPdf } from '@/features/pdf-transform';



type BuyerDetails = {
  address: string
  account: string
  bank: string
  mfo: string
  inn: string
  oked: string
}

type ProductItem = {
  id: number
  name: string
  unit: string
  quantity: number
  amountWithoutVat: number | null
  vatRate: number
}

type ContractForm = {
  contractNumber: string
  contractDate: string
  buyerName: string
  buyerDirector: string
  buyer: BuyerDetails
  products: ProductItem[]
}

type CalculatedProduct = ProductItem & {
  netAmount: number
  vatAmount: number
  grossAmount: number
}

type Totals = {
  netAmount: number
  vatAmount: number
  grossAmount: number
}

const nextProductId = ref(2)

const form = reactive<ContractForm>({
  contractNumber: '',
  contractDate: '',
  buyerName: '',
  buyerDirector: '',
  buyer: {
    address: '',
    account: '',
    bank: '',
    mfo: '',
    inn: '',
    oked: '',
  },
  products: [
    {
      id: 1,
      name: '',
      unit: 'тн',
      quantity: 1,
      amountWithoutVat: null,
      vatRate: 6,
    },
  ],
})

function addProduct() {
  form.products.push({
    id: nextProductId.value++,
    name: '',
    unit: 'тн',
    quantity: 1,
    amountWithoutVat: null,
    vatRate: 6,
  })
}

function removeProduct(id: number) {
  if (form.products.length === 1) return

  form.products = form.products.filter(product => product.id !== id)
}

// Все денежные расчёты выполняем в копейках,
// чтобы уменьшить погрешности вычислений с дробными числами.
function toCents(value: number): number {
  return Math.round(value * 100)
}

function fromCents(value: number): number {
  return value / 100
}

// Вводится сумма БЕЗ НДС, остальное считается:
// НДС = сумма × ставка / 100, сумма с НДС = сумма + НДС.
const calculatedProducts = computed<CalculatedProduct[]>(() => {
  return form.products.map(product => {
    const netCents = toCents(
      Math.max(0, product.amountWithoutVat ?? 0),
    )

    const rate = Math.max(0, product.vatRate)

    const vatCents = Math.round(netCents * rate / 100)

    const grossCents = netCents + vatCents

    return {
      ...product,
      netAmount: fromCents(netCents),
      vatAmount: fromCents(vatCents),
      grossAmount: fromCents(grossCents),
    }
  })
})

const totals = computed<Totals>(() => {
  const result = calculatedProducts.value.reduce(
    (accumulator, product) => ({
      netAmount: accumulator.netAmount + toCents(product.netAmount),
      vatAmount: accumulator.vatAmount + toCents(product.vatAmount),
      grossAmount: accumulator.grossAmount + toCents(product.grossAmount),
    }),
    {
      netAmount: 0,
      vatAmount: 0,
      grossAmount: 0,
    },
  )

  return {
    netAmount: fromCents(result.netAmount),
    vatAmount: fromCents(result.vatAmount),
    grossAmount: fromCents(result.grossAmount),
  }
})

function formatMoney(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)
}

const submittedData = ref<{
  contractNumber: string
  contractDate: string
  buyerName: string
  buyerDirector: string
  buyer: BuyerDetails
  products: CalculatedProduct[]
  totals: Totals
} | null>(null)

// ---------- История договоров (localStorage) ----------

const HISTORY_KEY = 'contract-generator:history'
const HISTORY_LIMIT = 50

type HistoryItem = {
  id: string
  createdAt: number
  data: ContractForm
}

function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.warn('Не удалось прочитать историю:', error)
    return []
  }
}

const history = ref<HistoryItem[]>(loadHistory())

function persistHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.value))
  } catch (error) {
    console.warn('Не удалось сохранить историю:', error)
  }
}

function addToHistory() {
  // Снимок формы без реактивных прокси
  const snapshot: ContractForm = JSON.parse(JSON.stringify(form))

  // Тот же договор (номер + дата + покупатель) обновляем, а не дублируем
  const rest = history.value.filter(item =>
    !(
      item.data.contractNumber === snapshot.contractNumber
      && item.data.contractDate === snapshot.contractDate
      && item.data.buyerName === snapshot.buyerName
    ),
  )

  history.value = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: Date.now(),
      data: snapshot,
    },
    ...rest,
  ].slice(0, HISTORY_LIMIT)

  persistHistory()
}

function applyHistory(item: HistoryItem) {
  const data: ContractForm = JSON.parse(JSON.stringify(item.data))

  form.contractNumber = data.contractNumber ?? ''
  form.contractDate = data.contractDate ?? ''
  form.buyerName = data.buyerName ?? ''
  form.buyerDirector = data.buyerDirector ?? ''

  form.buyer.address = data.buyer?.address ?? ''
  form.buyer.account = data.buyer?.account ?? ''
  form.buyer.bank = data.buyer?.bank ?? ''
  form.buyer.mfo = data.buyer?.mfo ?? ''
  form.buyer.inn = data.buyer?.inn ?? ''
  form.buyer.oked = data.buyer?.oked ?? ''

  const source: any[] = Array.isArray(data.products) ? data.products : []

  const products: ProductItem[] = source.map((product, index) => {
    const rate = Number(product.vatRate ?? 6)
    let net: number | null = null

    if (product.amountWithoutVat != null) {
      net = Number(product.amountWithoutVat)
    } else if (product.amountWithVat != null) {
      // Старые записи хранили сумму с НДС — пересчитываем в сумму без НДС
      const grossCents = toCents(Number(product.amountWithVat))
      const vatCents = Math.round(grossCents * rate / (100 + rate))
      net = fromCents(grossCents - vatCents)
    }

    return {
      id: index + 1,
      name: product.name ?? '',
      unit: product.unit ?? 'тн',
      quantity: Number(product.quantity ?? 1),
      amountWithoutVat: net,
      vatRate: rate,
    }
  })

  form.products = products.length
    ? products
    : [{ id: 1, name: '', unit: 'тн', quantity: 1, amountWithoutVat: null, vatRate: 6 }]
  nextProductId.value = form.products.length + 1

  submittedData.value = null
  errorMessage.value = ''

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function removeHistoryItem(id: string) {
  history.value = history.value.filter(item => item.id !== id)
  persistHistory()
}

function clearHistory() {
  if (!window.confirm('Очистить всю историю договоров?')) return

  history.value = []
  persistHistory()
}

function formatDate(iso: string): string {
  if (!iso) return '—'

  const [year, month, day] = iso.split('-')
  return `${day}.${month}.${year}`
}

const isGenerating = ref(false)
const errorMessage = ref('')

async function submitForm() {
  submittedData.value = {
    contractNumber: form.contractNumber,
    contractDate: form.contractDate,
    buyerName: form.buyerName,
    buyerDirector: form.buyerDirector,
    buyer: { ...form.buyer },
    products: calculatedProducts.value.map(product => ({ ...product })),
    totals: { ...totals.value },
  }

  errorMessage.value = ''
  isGenerating.value = true

  try {
    await generateContractPdf({
      contractNumber: submittedData.value.contractNumber,
      contractDate: submittedData.value.contractDate,
      buyerName: submittedData.value.buyerName,
      buyerDirector: submittedData.value.buyerDirector,
      buyer: submittedData.value.buyer,
      products: submittedData.value.products.map(product => ({
        name: product.name,
        unit: product.unit,
        quantity: product.quantity,
        vatRate: product.vatRate,
        netAmount: product.netAmount,
        vatAmount: product.vatAmount,
        grossAmount: product.grossAmount,
      })),
      totals: submittedData.value.totals,
    })

    addToHistory()
  } catch (error) {
    console.error('Ошибка генерации PDF:', error)
    errorMessage.value = 'Не удалось создать PDF. Подробности в консоли.'
  } finally {
    isGenerating.value = false
  }
}
</script>

<template>
  <div class="layout">
    <header class="page-header">
      <h1>Генератор договоров</h1>
      <p>Данные договора купли-продажи</p>
    </header>

    <main class="page">
      <form class="form" @submit.prevent="submitForm">
        <section class="form-section">
          <h2>Данные договора</h2>

          <div class="fields-grid">
            <label class="field">
              <span>Номер договора</span>
              <input
                v-model.trim="form.contractNumber"
                type="text"
                placeholder="Например, 217"
                required
              />
            </label>

            <label class="field">
              <span>Дата договора</span>
              <input
                v-model="form.contractDate"
                type="date"
                required
              />
            </label>
          </div>
        </section>

        <section class="form-section">
          <div class="section-heading">
            <h2>Товары</h2>

            <button
              class="add-button"
              type="button"
              @click="addProduct"
            >
              <span class="plus-icon">+</span>
              Добавить товар
            </button>
          </div>

          <article
            v-for="(product, index) in form.products"
            :key="product.id"
            class="product-card"
          >
            <div class="product-heading">
              <h3>Товар №{{ index + 1 }}</h3>

              <button
                v-if="form.products.length > 1"
                class="remove-button"
                type="button"
                @click="removeProduct(product.id)"
              >
                Удалить
              </button>
            </div>

            <div class="fields-grid">
              <label class="field full-width">
                <span>Наименование товара</span>
                <input
                  v-model.trim="product.name"
                  type="text"
                  placeholder="Например, Феррохром ФХ850А"
                  required
                />
              </label>

              <label class="field">
                <span>Ед. изм.</span>
                <input
                  v-model.trim="product.unit"
                  type="text"
                  placeholder="тн"
                  required
                />
              </label>

              <label class="field">
                <span>Количество</span>
                <input
                  v-model.number="product.quantity"
                  type="number"
                  min="0.001"
                  step="any"
                  placeholder="1"
                  required
                />
              </label>

              <label class="field">
                <span>Сумма без НДС, сум</span>
                <input
                  v-model.number="product.amountWithoutVat"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="43 400 000"
                  required
                />
              </label>

              <label class="field">
                <span>Ставка НДС, %</span>
                <input
                  v-model.number="product.vatRate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  required
                />
              </label>
            </div>

            <div class="calculation">
              <div class="calculation-row">
                <span>Сумма без НДС</span>
                <strong>
                  {{ formatMoney(
                    calculatedProducts[index]?.netAmount ?? 0
                  ) }} сум
                </strong>
              </div>

              <div class="calculation-row">
                <span>Сумма НДС</span>
                <strong>
                  {{ formatMoney(
                    calculatedProducts[index]?.vatAmount ?? 0
                  ) }} сум
                </strong>
              </div>

              <div class="calculation-row total-row">
                <span>Сумма с НДС</span>
                <strong>
                  {{ formatMoney(
                    calculatedProducts[index]?.grossAmount ?? 0
                  ) }} сум
                </strong>
              </div>
            </div>
          </article>
        </section>

        <section class="form-section totals-section">
          <h2>Общие итоги по договору</h2>

          <div class="calculation-row">
            <span>Количество позиций</span>
            <strong>{{ form.products.length }}</strong>
          </div>

          <div class="calculation-row">
            <span>Общая сумма без НДС</span>
            <strong>{{ formatMoney(totals.netAmount) }} сум</strong>
          </div>

          <div class="calculation-row">
            <span>Общая сумма НДС</span>
            <strong>{{ formatMoney(totals.vatAmount) }} сум</strong>
          </div>

          <div class="grand-total">
            <span>Общая сумма с НДС</span>
            <strong>{{ formatMoney(totals.grossAmount) }} сум</strong>
          </div>
        </section>

        <section class="form-section">
          <h2>Покупатель</h2>

          <label class="field">
            <span>Наименование покупателя / партнёра</span>
            <input
              v-model.trim="form.buyerName"
              type="text"
              placeholder="Например, Magmatik Metall"
              required
            />
          </label>

          <label class="field director-field">
            <span>Директор покупателя</span>
            <input
              v-model.trim="form.buyerDirector"
              type="text"
              placeholder="ФИО директора (необязательно)"
            />
          </label>

          <h3 class="subheading">Реквизиты покупателя</h3>

          <p class="section-description">
            Необязательные поля. Если реквизиты не заполнены,
            в документе останутся пустые строки (_______) для заполнения вручную.
          </p>

          <div class="fields-grid">
            <label class="field full-width">
              <span>Адрес</span>
              <input
                v-model.trim="form.buyer.address"
                type="text"
                placeholder="Юридический адрес"
              />
            </label>

            <label class="field">
              <span>Расчётный счёт</span>
              <input
                v-model.trim="form.buyer.account"
                type="text"
                placeholder="Номер счёта"
              />
            </label>

            <label class="field">
              <span>Банк</span>
              <input
                v-model.trim="form.buyer.bank"
                type="text"
                placeholder="Наименование банка"
              />
            </label>

            <label class="field">
              <span>МФО</span>
              <input
                v-model.trim="form.buyer.mfo"
                type="text"
                placeholder="МФО банка"
              />
            </label>

            <label class="field">
              <span>ИНН</span>
              <input
                v-model.trim="form.buyer.inn"
                type="text"
                placeholder="ИНН покупателя"
              />
            </label>

            <label class="field">
              <span>ОКЭД</span>
              <input
                v-model.trim="form.buyer.oked"
                type="text"
                placeholder="Код деятельности"
              />
            </label>
          </div>
        </section>

        <button
          class="submit-button"
          type="submit"
          :disabled="isGenerating"
        >
          {{ isGenerating ? 'Создание PDF…' : 'Скачать договор (PDF)' }}
        </button>

        <p v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </p>
      </form>

      <section v-if="submittedData" class="result">
        <h2>Данные подготовлены</h2>

        <p>
          Договор №{{ submittedData.contractNumber }}
          от {{ submittedData.contractDate }}
        </p>

        <p>Покупатель: {{ submittedData.buyerName }}</p>
        <p v-if="submittedData.buyerDirector">
          Директор: {{ submittedData.buyerDirector }}
        </p>

        <div
          v-for="product in submittedData.products"
          :key="product.id"
        >
          <p>{{ product.name }}</p>
          <p>
            Количество: {{ product.quantity }} {{ product.unit }}
          </p>
          <p>
            Без НДС: {{ formatMoney(product.netAmount) }} сум
          </p>
          <p>
            НДС: {{ formatMoney(product.vatAmount) }} сум
          </p>
          <p>
            С НДС: {{ formatMoney(product.grossAmount) }} сум
          </p>
        </div>

        <hr />

        <p>
          <strong>
            Итого с НДС:
            {{ formatMoney(submittedData.totals.grossAmount) }} сум
          </strong>
        </p>
      </section>
    </main>

    <aside class="history">
      <div class="history-header">
        <h2>История</h2>

        <button
          v-if="history.length"
          class="clear-button"
          type="button"
          @click="clearHistory"
        >
          Очистить
        </button>
      </div>

      <p v-if="!history.length" class="history-empty">
        Здесь появятся созданные договоры.
      </p>

      <ul v-else class="history-list">
        <li
          v-for="item in history"
          :key="item.id"
          class="history-card"
        >
          <div class="history-card-body">
            <div class="history-card-top">
              <strong>Договор №{{ item.data.contractNumber }}</strong>
              <span>{{ formatDate(item.data.contractDate) }}</span>
            </div>

            <p class="history-company">{{ item.data.buyerName }}</p>
          </div>

          <div class="history-actions">
            <button
              class="copy-button"
              type="button"
              @click="applyHistory(item)"
            >
              Копировать
            </button>

            <button
              class="delete-button"
              type="button"
              aria-label="Удалить из истории"
              @click="removeHistoryItem(item.id)"
            >
              Удалить
            </button>
          </div>
        </li>
      </ul>
    </aside>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  align-items: start;
  width: min(100% - 48px, 1400px);
  margin: 40px auto;
  color: #1f2937;
  font-family: Arial, sans-serif;
}

.layout > .page-header {
  grid-column: 1 / -1;
  margin-bottom: 0;
}

.page {
  min-width: 0;
}

.history {
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  max-height: calc(100vh - 48px);
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #f9fafb;
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.history-header h2 {
  margin: 0;
  font-size: 19px;
}

.history-empty {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}

.history-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
}

.history-card-body {
  flex: 1;
  min-width: 0;
}

.history-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  font-size: 15px;
}

.history-card-top span {
  color: #6b7280;
  font-size: 14px;
}

.history-company {
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.history-actions {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
}

.copy-button,
.delete-button,
.clear-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 12px;
  border-radius: 7px;
  font: inherit;
  font-size: 14px;
  white-space: nowrap;
  cursor: pointer;
}

.copy-button {
  border: 1px solid #bfdbfe;
  background: #eff6ff;
  color: #1d4ed8;
}

.copy-button:hover {
  background: #dbeafe;
}

.delete-button,
.clear-button {
  border: 1px solid #fecaca;
  background: #fff;
  color: #b91c1c;
}

.delete-button:hover,
.clear-button:hover {
  background: #fef2f2;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.page-header p,
.section-description {
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-section {
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.form-section h2 {
  margin: 0 0 20px;
  font-size: 19px;
}

.section-heading,
.product-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.section-heading h2,
.product-heading h3 {
  margin: 0;
}

.fields-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.field span {
  font-size: 14px;
  font-weight: 500;
}

.field input {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 7px;
  background: #fff;
  color: #111827;
  font: inherit;
  outline: none;
}

.field input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 12%);
}

.full-width {
  grid-column: 1 / -1;
}

.product-card {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}

.product-heading {
  margin-bottom: 20px;
}

.product-heading h3 {
  font-size: 16px;
}

.add-button,
.remove-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 7px;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}

.add-button {
  border: 1px solid #bfdbfe;
  background: #eff6ff;
  color: #1d4ed8;
}

.plus-icon {
  font-size: 20px;
  line-height: 1;
}

.remove-button {
  border: 1px solid #fecaca;
  background: #fff;
  color: #b91c1c;
}

.calculation {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

.calculation-row,
.grand-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.calculation-row {
  font-size: 14px;
}

.calculation-row span {
  color: #6b7280;
}

.calculation-row strong,
.grand-total strong {
  text-align: right;
  overflow-wrap: anywhere;
}

.total-row {
  padding-top: 12px;
  border-top: 1px solid #e5e7eb;
}

.totals-section {
  background: #f9fafb;
}

.totals-section .calculation-row {
  margin-top: 16px;
}

.grand-total {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid #d1d5db;
  font-size: 16px;
}

.grand-total strong {
  color: #047857;
  font-size: 20px;
}

.director-field {
  margin-top: 20px;
}

.subheading {
  margin: 28px 0 0;
  font-size: 16px;
}

.section-description {
  margin: 8px 0 20px;
}

.submit-button {
  align-self: flex-start;
  min-height: 46px;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.submit-button:hover:not(:disabled) {
  background: #1d4ed8;
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: wait;
}

.error-message {
  margin: 0;
  color: #b91c1c;
  font-size: 14px;
}

.result {
  margin-top: 24px;
  padding: 24px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  overflow-wrap: anywhere;
}

.result h2 {
  margin-top: 0;
}

@media (max-width: 1024px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .history {
    position: static;
    max-height: none;
  }

  .history-list {
    max-height: 520px;
  }
}

@media (max-width: 600px) {
  .layout {
    margin-top: 24px;
  }

  .fields-grid {
    grid-template-columns: 1fr;
  }

  .full-width {
    grid-column: auto;
  }

  .form-section {
    padding: 18px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .submit-button {
    width: 100%;
  }

  .history {
    padding: 18px;
  }

  .history-card {
    flex-direction: column;
    align-items: stretch;
  }

  .history-actions {
    justify-content: flex-end;
  }
}
</style>
