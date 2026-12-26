<script setup lang="ts">
import { ContractForm } from '@/widgets/contract-form'
import { useContractWorkspace } from '../model/use-contract-workspace'

const {
  form,
  calculatedProducts,
  totals,
  submittedData,
  isGenerating,
  errorMessage,
  addProduct,
  removeProduct,
  submitForm,
} = useContractWorkspace()
</script>

<template>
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
</template>

<style scoped>
.page {
  width: min(100% - 48px, 1340px);
  margin: 26px auto 52px;
}

@media (max-width: 680px) {
  .page {
    width: min(100% - 28px, 1340px);
    margin: 18px auto 36px;
  }
}
</style>
