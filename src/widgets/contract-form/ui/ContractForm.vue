<script setup lang="ts">
import type {
  CalculatedProduct,
  ContractFormData,
  ContractTotals,
  SubmittedContract,
} from '@/entities/contract'
import { useSaveDirectory } from '@/features/contract-pdf'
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

const { isDesktop, saveDirectory, chooseSaveDirectory } = useSaveDirectory()
</script>

<template>
  <form class="form-layout" novalidate @submit.prevent="emit('submit')">
    <div class="form-main">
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

      <BuyerSection
        v-model:buyer-name="form.buyerName"
        v-model:buyer-director="form.buyerDirector"
        v-model:buyer="form.buyer"
      />
    </div>

    <aside class="form-aside">
      <TotalsSection
        :items-count="form.products.length"
        :totals="totals"
      />

      <div class="actions-card">
        <div v-if="isDesktop" class="save-dir-box">
          <div class="save-dir-info">
            <span class="save-dir-label">Папка сохранения</span>
            <span
              class="save-dir-path"
              :title="saveDirectory || undefined"
            >
              {{ saveDirectory || 'Не выбрана — спросим при сохранении' }}
            </span>
          </div>
          <BaseButton
            variant="secondary"
            class="dir-button"
            @click="chooseSaveDirectory"
          >
            {{ saveDirectory ? 'Сменить' : 'Выбрать' }}
          </BaseButton>
        </div>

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
          {{
            isGenerating
              ? 'Создание PDF…'
              : isDesktop
                ? 'Сохранить договор (PDF)'
                : 'Скачать договор (PDF)'
          }}
        </BaseButton>

        <p class="submit-hint">
          Договор автоматически сохранится во вкладке «История»
        </p>

        <p v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </p>
      </div>

      <ContractResult v-if="submittedData" :data="submittedData" />
    </aside>
  </form>
</template>

<style scoped>
.form-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(310px, 0.85fr);
  gap: 24px;
  align-items: start;
}

.form-main {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.form-aside {
  position: sticky;
  top: 88px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.actions-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.save-dir-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--color-surface-subtle);
  border: 1px solid var(--color-border);
}

.save-dir-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.save-dir-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--color-text-muted);
}

.save-dir-path {
  font-size: 12.5px;
  color: var(--color-text-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dir-button {
  flex-shrink: 0;
  padding: 6px 12px;
  font-size: 12.5px;
}

.submit-button {
  width: 100%;
  min-height: 46px;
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
  margin: 0;
  text-align: center;
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.error-message {
  margin: 4px 0 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-danger-border);
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 13.5px;
}

@media (max-width: 1024px) {
  .form-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .form-aside {
    position: static;
  }
}
</style>
