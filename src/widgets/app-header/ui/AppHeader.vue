<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useContractHistory } from '@/features/contract-history'

const { history } = useContractHistory()
</script>

<template>
  <header class="appbar">
    <div class="appbar-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="m9 15 2 2 4-4" />
          </svg>
        </span>
        <div>
          <span class="brand-title">Генератор договоров</span>
          <span class="brand-subtitle">Договор, спецификация и протокол в PDF</span>
        </div>
      </RouterLink>

      <nav class="nav" aria-label="Основная навигация">
        <RouterLink class="nav-link" to="/" exact-active-class="is-active">
          Новый договор
        </RouterLink>

        <RouterLink class="nav-link" to="/history" active-class="is-active">
          <span>История</span>
          <span v-if="history.length" class="count-pill tabular-nums">{{ history.length }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.appbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgb(255 255 255 / 80%);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--color-border);
}

.appbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: min(100% - 48px, 1340px);
  margin: 0 auto;
  padding: 12px 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: inherit;
  min-width: 0;
}

.brand-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  color: var(--color-text-strong);
}

.brand-icon svg {
  width: 19px;
  height: 19px;
}

.brand-title {
  display: block;
  font-size: 16.5px;
  font-weight: 700;
  color: var(--color-text-strong);
  letter-spacing: -0.015em;
  line-height: 1.2;
}

.brand-subtitle {
  display: block;
  margin-top: 1px;
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.25;
}

.nav {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 12px;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  flex-shrink: 0;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.16s ease,
    color 0.16s ease,
    box-shadow 0.16s ease;
}

.nav-link:hover {
  color: var(--color-text-strong);
}

.nav-link.is-active {
  background: var(--color-surface);
  color: var(--color-text-strong);
  font-weight: 600;
  box-shadow: 0 1px 3px rgb(0 0 0 / 8%);
}

.count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--radius-pill);
  background: var(--color-green-soft);
  color: var(--color-green-text);
  font-size: 11px;
  font-weight: 700;
}

@media (max-width: 680px) {
  .appbar-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    width: min(100% - 28px, 1340px);
  }

  .nav {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .nav-link {
    justify-content: center;
  }
}
</style>
