<script setup lang="ts">
import type { HistoryItem } from '@/features/contract-history'
import { BaseButton, formatDateShort } from '@/shared'

defineProps<{
  item: HistoryItem
}>()

const emit = defineEmits<{
  copy: [item: HistoryItem]
  remove: [id: string]
}>()
</script>

<template>
  <li class="history-card">
    <div class="history-card-body">
      <div class="history-meta">
        <span class="contract-num">Договор №{{ item.data.contractNumber }}</span>
        <span class="date-chip tabular-nums">{{ formatDateShort(item.data.contractDate) }}</span>
      </div>

      <p class="history-company">{{ item.data.buyerName }}</p>
    </div>

    <div class="history-actions">
      <BaseButton variant="secondary" @click="emit('copy', item)">
        Копировать
      </BaseButton>

      <BaseButton
        variant="danger"
        aria-label="Удалить из истории"
        @click="emit('remove', item.id)"
      >
        Удалить
      </BaseButton>
    </div>
  </li>
</template>

<style scoped>
.history-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 16px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.history-card:hover {
  border-color: var(--color-border-hover);
  box-shadow: 0 2px 6px rgb(0 0 0 / 6%), 0 10px 26px rgb(0 0 0 / 6%);
}

.history-card-body {
  flex: 1;
  min-width: 0;
}

.history-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.history-company {
  margin: 8px 0 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.015em;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.contract-num {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text-strong);
}

.date-chip {
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  color: var(--color-text-strong);
  font-size: 15px;
  font-weight: 700;
}

.history-actions {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
}

.history-actions :deep(.base-button) {
  padding: 8px 14px;
  font-size: 13.5px;
}

@media (max-width: 640px) {
  .history-card {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 14px 16px;
  }

  .history-company {
    font-size: 16.5px;
  }

  .history-actions {
    justify-content: flex-end;
  }
}
</style>
