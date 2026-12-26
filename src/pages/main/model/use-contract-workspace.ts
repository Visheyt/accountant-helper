import { computed, onMounted, ref } from 'vue'
import {
  calculateProduct,
  calculateTotals,
  createEmptyContractForm,
  createEmptyProduct,
  isProductComplete,
  normalizeLegacyProduct,
  validateContractForm,
  type ContractFormData,
  type LegacyProduct,
  type SubmittedContract,
} from '@/entities/contract'
import { useContractHistory, type HistoryItem } from '@/features/contract-history'
import { generateContractPdf } from '@/features/contract-pdf'

const form = ref<ContractFormData>(createEmptyContractForm())
const nextProductId = ref(2)
const isGenerating = ref(false)
const errorMessage = ref('')
const submittedData = ref<SubmittedContract | null>(null)

export function useContractWorkspace() {
  const { addItem, consumePendingDraft } = useContractHistory()

  const calculatedProducts = computed(() => form.value.products.map(calculateProduct))
  const totals = computed(() => calculateTotals(calculatedProducts.value))

  function addProduct(): void {
    if (!form.value.products.every(isProductComplete)) return
    form.value.products.push(createEmptyProduct(nextProductId.value++))
  }

  function removeProduct(id: number): void {
    if (form.value.products.length <= 1) return
    form.value.products = form.value.products.filter((product) => product.id !== id)
  }

  function applyHistory(item: HistoryItem): void {
    const data = item.data

    form.value.contractNumber = data.contractNumber ?? ''
    form.value.contractDate = data.contractDate ?? ''
    form.value.buyerName = data.buyerName ?? ''
    form.value.buyerDirector = data.buyerDirector ?? ''

    form.value.buyer.address = data.buyer?.address ?? ''
    form.value.buyer.account = data.buyer?.account ?? ''
    form.value.buyer.bank = data.buyer?.bank ?? ''
    form.value.buyer.mfo = data.buyer?.mfo ?? ''
    form.value.buyer.inn = data.buyer?.inn ?? ''
    form.value.buyer.oked = data.buyer?.oked ?? ''

    const source: LegacyProduct[] = Array.isArray(data.products) ? data.products : []
    const products = source.map((product, index) =>
      normalizeLegacyProduct(product, nextProductId.value + index),
    )

    form.value.products = products.length ? products : [createEmptyProduct(nextProductId.value)]
    nextProductId.value = Math.max(...form.value.products.map((product) => product.id)) + 1

    submittedData.value = null
    errorMessage.value = ''

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  onMounted(() => {
    const draft = consumePendingDraft()
    if (draft) applyHistory(draft)
  })

  async function submitForm(): Promise<void> {
    if (isGenerating.value) return

    const validationError = validateContractForm(form.value)
    if (validationError) {
      errorMessage.value = validationError
      return
    }

    const snapshot: SubmittedContract = {
      contractNumber: form.value.contractNumber,
      contractDate: form.value.contractDate,
      buyerName: form.value.buyerName,
      buyerDirector: form.value.buyerDirector,
      buyer: { ...form.value.buyer },
      products: calculatedProducts.value.map((product) => ({ ...product })),
      totals: { ...totals.value },
    }

    errorMessage.value = ''
    isGenerating.value = true

    try {
      const result = await generateContractPdf({
        contractNumber: snapshot.contractNumber,
        contractDate: snapshot.contractDate,
        buyerName: snapshot.buyerName,
        buyerDirector: snapshot.buyerDirector,
        buyer: { ...snapshot.buyer },
        products: snapshot.products.map((product) => ({
          name: product.name,
          unit: product.unit,
          quantity: product.quantity,
          unitPrice: Math.max(0, Number(product.amountWithoutVat) || 0),
          vatRate: product.vatRate,
          netAmount: product.netAmount,
          vatAmount: product.vatAmount,
          grossAmount: product.grossAmount,
        })),
        totals: { ...snapshot.totals },
      })

      if (!result) {
        return
      }

      submittedData.value = result.savedPath
        ? { ...snapshot, savedPath: result.savedPath }
        : snapshot
      addItem(form.value)
    } catch (error) {
      submittedData.value = null
      console.error('Ошибка генерации PDF:', error)
      errorMessage.value = 'Не удалось создать PDF. Подробности в консоли.'
    } finally {
      isGenerating.value = false
    }
  }

  return {
    form,
    calculatedProducts,
    totals,
    submittedData,
    isGenerating,
    errorMessage,
    addProduct,
    removeProduct,
    submitForm,
  }
}
