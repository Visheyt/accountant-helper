<script setup lang="ts">
import type { HistoryItem } from '@/features/contract-history'
import { BaseButton } from '@/shared'
import HistoryCard from './HistoryCard.vue'

defineProps<{
  items: HistoryItem[]
}>()

const emit = defineEmits<{
  copy: [item: HistoryItem]
  remove: [id: string]
  clear: []
}>()
</script>

<template>
  <aside class="history">
    <div class="history-header">
      <div class="heading-left">
        <span class="history-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l4 2" />
          </svg>
        </span>
        <div class="title-row">
          <h2>История</h2>
          <span v-if="items.length" class="count-pill">{{ items.length }}</span>
        </div>
      </div>

      <BaseButton
        v-if="items.length"
        variant="danger"
        @click="emit('clear')"
      >
        Очистить
      </BaseButton>
    </div>

    <div v-if="!items.length" class="history-empty">
      <span class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 15h6" />
        </svg>
      </span>
      <strong>Пока пусто</strong>
      <p>Созданные договоры появятся здесь — их можно будет копировать в один клик.</p>
    </div>

    <ul v-else class="history-list">
      <HistoryCard
        v-for="item in items"
        :key="item.id"
        :item="item"
        @copy="emit('copy', $event)"
        @remove="emit('remove', $event)"
      />
    </ul>
  </aside>
</template>

<style scoped>
.history {
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-height: calc(100vh - 48px);
  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: rgb(255 255 255 / 78%);
  backdrop-filter: blur(8px);
  box-shadow: var(--shadow-card);
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.heading-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.history-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
}

.history-icon svg {
  width: 18px;
  height: 18px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.history-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.01em;
}

.count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 22px;
  padding: 0 7px;
  border-radius: var(--radius-pill);
  background: var(--color-primary-soft);
  color: var(--color-primary-text);
  font-size: 12px;
  font-weight: 700;
}

.history-header :deep(.base-button) {
  padding: 6px 11px;
  font-size: 13px;
}

.history-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 36px 20px;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-card);
  background: var(--color-surface-subtle);
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 12px;
  border-radius: 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-placeholder);
}

.empty-icon svg {
  width: 24px;
  height: 24px;
}

.history-empty strong {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-strong);
}

.history-empty p {
  margin: 6px 0 0;
  max-width: 260px;
  color: var(--color-text-muted);
  font-size: 13px;
  line-height: 1.5;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 2px 4px 2px 0;
  overflow-y: auto;
  list-style: none;
}

.history-list::-webkit-scrollbar {
  width: 6px;
}

.history-list::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 999px;
}

.history-list::-webkit-scrollbar-track {
  background: transparent;
}

@media (max-width: 1024px) {
  .history {
    position: static;
    max-height: none;
  }

  .history-list {
    max-height: 520px;
  }
}

@media (max-width: 600px) {
  .history {
    padding: 18px;
  }
}
</style>
