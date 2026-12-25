<script setup lang="ts">
import { ContractForm } from '@/widgets/contract-form'
import { ContractHistory } from '@/widgets/contract-history'
import { useContractWorkspace } from '../model/use-contract-workspace'

const {
  form,
  calculatedProducts,
  totals,
  submittedData,
  isGenerating,
  errorMessage,
  history,
  addProduct,
  removeProduct,
  applyHistory,
  removeHistoryItem,
  clearHistory,
  submitForm,
} = useContractWorkspace()
</script>

<template>
  <div class="layout">
    <header class="page-header">
      <div class="brand">
        <span class="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="m9 15 2 2 4-4" />
          </svg>
        </span>
        <div>
          <h1>Генератор договоров</h1>
          <p>Быстрое создание договора купли-продажи, спецификации и протокола в PDF</p>
        </div>
      </div>
    </header>

    <main class="page">
      <ContractForm
        v-model:form="form"
        :calculated-products="calculatedProducts"
        :totals="totals"
        :submitted-data="submittedData"
        :is-generating="isGenerating"
        :error-message="errorMessage"
        @submit="submitForm"
        @add-product="addProduct"
        @remove-product="removeProduct"
      />
    </main>

    <ContractHistory
      :items="history"
      @copy="applyHistory"
      @remove="removeHistoryItem"
      @clear="clearHistory"
    />
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(320px, 0.85fr);
  gap: 28px;
  align-items: start;
  width: min(100% - 48px, 1340px);
  margin: 36px auto 56px;
}

.page-header {
  grid-column: 1 / -1;
  margin-bottom: 4px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.brand-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--color-primary);
  color: #ffffff;
  box-shadow: var(--shadow-primary);
}

.brand-icon svg {
  width: 22px;
  height: 22px;
}

.page-header h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.page-header p {
  margin: 3px 0 0;
  color: var(--color-text-muted);
  font-size: 13.5px;
}

.page {
  min-width: 0;
}

@media (max-width: 1024px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 600px) {
  .layout {
    width: min(100% - 28px, 1340px);
    margin: 22px auto 40px;
    gap: 20px;
  }

  .brand {
    align-items: flex-start;
  }

  .brand-icon {
    width: 44px;
    height: 44px;
    border-radius: 13px;
  }

  .page-header h1 {
    font-size: 23px;
  }
}
</style>
