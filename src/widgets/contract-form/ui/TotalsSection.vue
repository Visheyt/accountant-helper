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
      <span class="grand-label">К оплате с учётом НДС</span>
      <strong class="tabular-nums">{{ formatMoney(totals.grossAmount) }} сум</strong>
    </div>
  </SectionCard>
</template>

<style scoped>
.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-accent-border);
}

.section-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  border: 1px solid var(--color-accent-border);
  color: var(--color-accent);
}

.section-icon svg {
  width: 18px;
  height: 18px;
}

.section-title {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.01em;
}

.summary-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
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
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--color-accent-border);
}

.grand-label {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--color-text-strong);
}

.grand-total strong {
  text-align: right;
  color: var(--color-green-text);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
</style>
