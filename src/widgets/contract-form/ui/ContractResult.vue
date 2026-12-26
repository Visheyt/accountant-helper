<script setup lang="ts">
import type { SubmittedContract } from '@/entities/contract'
import { formatDateShort, formatMoney, formatQuantity } from '@/shared'

defineProps<{
  data: SubmittedContract
}>()
</script>

<template>
  <section class="result">
    <div class="result-header">
      <span class="check-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <div>
        <h2>Договор готов</h2>
        <p class="result-meta">
          №{{ data.contractNumber }} от {{ formatDateShort(data.contractDate) }} · {{ data.buyerName }}
        </p>
      </div>
    </div>

    <p v-if="data.buyerDirector" class="director-line">
      Директор: <strong>{{ data.buyerDirector }}</strong>
    </p>

    <p v-if="data.savedPath" class="saved-path">
      Сохранено: <strong>{{ data.savedPath }}</strong>
    </p>

    <div class="result-products">
      <div
        v-for="product in data.products"
        :key="product.id"
        class="result-product"
      >
        <div class="product-top">
          <strong>{{ product.name }}</strong>
          <span class="qty-pill">{{ formatQuantity(product.quantity) }} {{ product.unit }}</span>
        </div>
        <div class="product-amounts">
          <span>Без НДС: <b class="tabular-nums">{{ formatMoney(product.netAmount) }}</b></span>
          <span>НДС: <b class="tabular-nums">{{ formatMoney(product.vatAmount) }}</b></span>
          <span>С НДС: <b class="tabular-nums">{{ formatMoney(product.grossAmount) }} сум</b></span>
        </div>
      </div>
    </div>

    <div class="result-total">
      <span>Итого с НДС</span>
      <strong class="tabular-nums">{{ formatMoney(data.totals.grossAmount) }} сум</strong>
    </div>
  </section>
</template>

<style scoped>
.result {
  padding: 20px;
  border: 1px solid var(--color-success-border);
  border-radius: var(--radius-md);
  background: var(--color-success-soft);
  box-shadow: var(--shadow-soft);
  overflow-wrap: anywhere;
}

.result-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.check-badge {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-success);
  color: #ffffff;
}

.check-badge svg {
  width: 20px;
  height: 20px;
}

.result h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--color-success-text);
}

.result-meta {
  margin: 2px 0 0;
  font-size: 13.5px;
  color: var(--color-success-text);
}

.director-line,
.saved-path {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--color-success-text);
  overflow-wrap: anywhere;
}

.result-products {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
}

.result-product {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  background: rgb(255 255 255 / 80%);
  border: 1px solid var(--color-success-border);
}

.product-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 14px;
  color: var(--color-text-strong);
}

.qty-pill {
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: var(--color-success-soft);
  color: var(--color-success-text);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.product-amounts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 6px;
  font-size: 13px;
  color: var(--color-text-muted);
}

.product-amounts b {
  color: var(--color-text-strong);
  font-weight: 600;
}

.result-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--color-success-border);
  color: var(--color-success-text);
}

.result-total strong {
  font-size: 19px;
  font-weight: 800;
}
</style>
