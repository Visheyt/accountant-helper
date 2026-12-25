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
      <div class="history-card-top">
        <strong class="contract-num">Договор №{{ item.data.contractNumber }}</strong>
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
  flex-direction: column;
  gap: 12px;
  padding: 15px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  box-shadow: var(--shadow-soft);
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease,
    transform 0.12s ease;
}

.history-card:hover {
  border-color: var(--color-primary-border);
  box-shadow: 0 6px 18px rgb(15 23 42 / 6%);
  transform: translateY(-1px);
}

.history-card-body {
  min-width: 0;
}

.history-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 10px;
}

.contract-num {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--color-text-strong);
}

.date-chip {
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: 12px;
  font-weight: 600;
}

.history-company {
  margin: 6px 0 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.history-actions {
  display: flex;
  gap: 8px;
}

.history-actions :deep(.base-button) {
  padding: 7px 12px;
  font-size: 13px;
}
</style>
