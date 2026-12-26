<script setup lang="ts">
import { FormField, SectionCard } from '@/shared'

const contractNumber = defineModel<string>('contractNumber', { required: true })
const contractDate = defineModel<string>('contractDate', { required: true })
</script>

<template>
  <SectionCard>
    <div class="section-header">
      <span class="section-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      </span>
      <div>
        <h2 class="section-title">Данные договора</h2>
        <p class="section-subtitle">Номер и дата подписания документа</p>
      </div>
    </div>

    <div class="fields-grid">
      <FormField label="Номер договора">
        <input
          v-model.trim="contractNumber"
          type="text"
          placeholder="Например, 217"
          required
        />
      </FormField>

      <FormField label="Дата договора">
        <input v-model="contractDate" type="date" required />
      </FormField>
    </div>
  </SectionCard>
</template>

<style scoped>
.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-surface-muted);
}

.section-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-card);
  background: var(--color-surface-muted);
  color: var(--color-text-strong);
}

.section-icon svg {
  width: 20px;
  height: 20px;
}

.section-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.01em;
}

.section-subtitle {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--color-text-muted);
}

.fields-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 600px) {
  .fields-grid {
    grid-template-columns: 1fr;
  }
}
</style>
