<script setup lang="ts">
import { RouterLink } from 'vue-router'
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
  <section class="history">
    <div class="history-header">
      <div>
        <div class="title-row">
          <h1>История договоров</h1>
          <span v-if="items.length" class="count-pill tabular-nums">{{ items.length }}</span>
        </div>
        <p class="subtitle">Сохранённые договоры можно скопировать в форму в один клик</p>
      </div>

      <BaseButton
        v-if="items.length"
        variant="danger"
        @click="emit('clear')"
      >
        Очистить историю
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
      <strong>История пока пуста</strong>
      <p>После скачивания PDF договоры автоматически сохранятся здесь.</p>
      <RouterLink class="create-link" to="/">Создать первый договор</RouterLink>
    </div>

    <ul v-else class="history-grid">
      <HistoryCard
        v-for="item in items"
        :key="item.id"
        :item="item"
        @copy="emit('copy', $event)"
        @remove="emit('remove', $event)"
      />
    </ul>
  </section>
</template>

<style scoped>
.history {
  width: min(100% - 48px, 1340px);
  margin: 28px auto 56px;
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 22px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.history-header h1 {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.02em;
}

.subtitle {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--color-text-muted);
}

.count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 24px;
  padding: 0 8px;
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-strong);
  font-size: 12.5px;
  font-weight: 600;
}

.history-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 64px 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 14px;
  border-radius: 14px;
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
}

.empty-icon svg {
  width: 26px;
  height: 26px;
}

.history-empty strong {
  font-size: 17px;
  font-weight: 600;
  color: var(--color-text-strong);
}

.history-empty p {
  margin: 6px 0 20px;
  max-width: 320px;
  color: var(--color-text-muted);
  font-size: 14px;
  line-height: 1.5;
}

.create-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 20px;
  border-radius: var(--radius-sm);
  background: var(--color-green);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: var(--shadow-primary);
  transition: background-color 0.15s ease;
}

.create-link:hover {
  background: var(--color-green-hover);
}

.history-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 680px) {
  .history {
    width: min(100% - 28px, 1340px);
    margin: 20px auto 40px;
  }

  .history-header h1 {
    font-size: 22px;
  }

  .history-grid {
    grid-template-columns: 1fr;
  }
}
</style>
