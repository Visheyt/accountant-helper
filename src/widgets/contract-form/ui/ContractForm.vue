<script setup lang="ts">
import type {
  CalculatedProduct,
  ContractFormData,
  ContractTotals,
  SubmittedContract,
} from '@/entities/contract'
import { BaseButton } from '@/shared'
import BuyerSection from './BuyerSection.vue'
import ContractMetaSection from './ContractMetaSection.vue'
import ContractResult from './ContractResult.vue'
import ProductsSection from './ProductsSection.vue'
import TotalsSection from './TotalsSection.vue'

const form = defineModel<ContractFormData>('form', { required: true })

defineProps<{
  calculatedProducts: CalculatedProduct[]
  totals: ContractTotals
  submittedData: SubmittedContract | null
  isGenerating: boolean
  errorMessage: string
}>()

const emit = defineEmits<{
  submit: []
  addProduct: []
  removeProduct: [id: number]
}>()
</script>

<template>
  <div class="contract-form-widget">
    <form class="form" @submit.prevent="emit('submit')">
      <ContractMetaSection
        v-model:contract-number="form.contractNumber"
        v-model:contract-date="form.contractDate"
      />

      <ProductsSection
        :products="form.products"
        :calculated-products="calculatedProducts"
        @add="emit('addProduct')"
        @remove="emit('removeProduct', $event)"
      />

      <TotalsSection
        :items-count="form.products.length"
        :totals="totals"
      />

      <BuyerSection
        v-model:buyer-name="form.buyerName"
        v-model:buyer-director="form.buyerDirector"
        v-model:buyer="form.buyer"
      />

      <div class="submit-row">
        <BaseButton
          class="submit-button"
          type="submit"
          variant="primary"
          :loading="isGenerating"
        >
          <span v-if="isGenerating" class="spinner" aria-hidden="true" />
          <svg
            v-else
            class="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
          {{ isGenerating ? 'Создание PDF…' : 'Скачать договор (PDF)' }}
        </BaseButton>

        <span class="submit-hint">Договор автоматически сохранится в историю</span>
      </div>

      <p v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </p>
    </form>

    <ContractResult v-if="submittedData" :data="submittedData" />
  </div>
</template>

<style scoped>
.contract-form-widget {
  min-width: 0;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.submit-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.btn-icon {
  width: 18px;
  height: 18px;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgb(255 255 255 / 40%);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.submit-hint {
  font-size: 13px;
  color: var(--color-text-muted);
}

.error-message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-danger-border);
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 14px;
}

@media (max-width: 600px) {
  .submit-button {
    width: 100%;
  }

  .submit-hint {
    width: 100%;
    text-align: center;
  }
}
</style>
