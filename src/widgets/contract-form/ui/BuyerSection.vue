<script setup lang="ts">
import type { BuyerDetails } from '@/entities/contract'
import { FormField, SectionCard } from '@/shared'

const buyerName = defineModel<string>('buyerName', { required: true })
const buyerDirector = defineModel<string>('buyerDirector', { required: true })
const buyer = defineModel<BuyerDetails>('buyer', { required: true })
</script>

<template>
  <SectionCard>
    <div class="section-header">
      <span class="section-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      </span>
      <div>
        <h2 class="section-title">Покупатель</h2>
        <p class="section-subtitle">Контрагент и реквизиты для печати</p>
      </div>
    </div>

    <div class="fields-grid main-buyer">
      <FormField label="Наименование покупателя / партнёра" full-width>
        <input
          v-model.trim="buyerName"
          type="text"
          placeholder="Например, Magmatik Metall"
          required
        />
      </FormField>

      <FormField label="Директор покупателя" full-width>
        <input
          v-model.trim="buyerDirector"
          type="text"
          placeholder="ФИО директора (необязательно)"
        />
      </FormField>
    </div>

    <div class="requisites-box">
      <h3 class="subheading">Реквизиты покупателя</h3>

      <p class="section-description">
        Необязательные поля — если оставить пустыми, в PDF останутся линии (_______) для заполнения вручную.
      </p>

      <div class="fields-grid">
        <FormField label="Адрес" full-width>
          <input
            v-model.trim="buyer.address"
            type="text"
            placeholder="Юридический адрес"
          />
        </FormField>

        <FormField label="Расчётный счёт">
          <input
            v-model.trim="buyer.account"
            type="text"
            placeholder="Номер счёта"
          />
        </FormField>

        <FormField label="Банк">
          <input
            v-model.trim="buyer.bank"
            type="text"
            placeholder="Наименование банка"
          />
        </FormField>

        <FormField label="МФО">
          <input
            v-model.trim="buyer.mfo"
            type="text"
            placeholder="МФО банка"
          />
        </FormField>

        <FormField label="ИНН">
          <input
            v-model.trim="buyer.inn"
            type="text"
            placeholder="ИНН покупателя"
          />
        </FormField>

        <FormField label="ОКЭД">
          <input
            v-model.trim="buyer.oked"
            type="text"
            placeholder="Код деятельности"
          />
        </FormField>
      </div>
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

.main-buyer {
  margin-bottom: 22px;
}

.requisites-box {
  padding: 18px;
  border-radius: var(--radius-card);
  background: var(--color-surface-subtle);
  border: 1px solid var(--color-border);
}

.subheading {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text-strong);
}

.section-description {
  margin: 6px 0 18px;
  color: var(--color-text-muted);
  font-size: 13px;
  line-height: 1.5;
}

.fields-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 600px) {
  .fields-grid {
    grid-template-columns: 1fr;
  }

  .requisites-box {
    padding: 14px;
  }
}
</style>
