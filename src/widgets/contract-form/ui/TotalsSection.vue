<script setup lang="ts">
import type { ContractTotals } from '@/entities/contract'
import { SectionCard, formatMoney } from '@/shared'

defineProps<{
  itemsCount: number
  totals: ContractTotals
}>()
</script>

<template>
  <SectionCard muted>
    <div class="section-header">
      <span class="section-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect width="16" height="20" x="4" y="2" rx="2" />
          <line x1="8" x2="16" y1="6" y2="6" />
          <path d="M8 10h.01" />
          <path d="M12 10h.01" />
          <path d="M16 10h.01" />
          <path d="M8 14h.01" />
          <path d="M12 14h.01" />
          <path d="M16 14h.01" />
          <path d="M8 18h8" />
        </svg>
      </span>
      <h2 class="section-title">Общие итоги по договору</h2>
    </div>

    <div class="summary-rows">
      <div class="summary-row">
        <span>Количество позиций</span>
        <strong class="tabular-nums">{{ itemsCount }}</strong>
      </div>

      <div class="summary-row">
        <span>Общая сумма без НДС</span>
        <strong class="tabular-nums">{{ formatMoney(totals.netAmount) }} сум</strong>
      </div>

      <div class="summary-row">
        <span>Общая сумма НДС</span>
        <strong class="tabular-nums">{{ formatMoney(totals.vatAmount) }} сум</strong>
      </div>
    </div>

    <div class="grand-total">
      <div>
        <span class="grand-label">К оплате с учётом НДС</span>
      </div>
      <strong class="tabular-nums">{{ formatMoney(totals.grossAmount) }} сум</strong>
    </div>
  </SectionCard>
</template>

<style scoped>
.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.section-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-card);
  background: #ffffff;
  border: 1px solid var(--color-success-border);
  color: var(--color-success-text);
}

.section-icon svg {
  width: 19px;
  height: 19px;
}

.section-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.01em;
}

.summary-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 14.5px;
}

.summary-row span {
  color: var(--color-text-muted);
}

.summary-row strong {
  text-align: right;
  font-weight: 600;
  color: var(--color-text-strong);
  overflow-wrap: anywhere;
}

.grand-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--color-success-border);
}

.grand-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-strong);
}

.grand-total strong {
  text-align: right;
  color: var(--color-success-text);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
</style>
