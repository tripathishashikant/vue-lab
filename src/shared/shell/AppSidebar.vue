<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { sections } from '@/data/sections'
import { useUiStore } from '@/stores/uiStore'

const route = useRoute()
const uiStore = useUiStore()

const currentYear = computed(() => new Date().getFullYear())

const links = computed(() => [
  { label: 'Dashboard', to: '/' },
  ...sections.map((section) => ({
    label: section.title,
    to: `/${section.slug}`,
  })),
  { label: 'Styleguide', to: '/styleguide' },
])

function handleNavigate() {
  if (window.innerWidth < 960) {
    uiStore.closeSidebar()
  }
}

function isActive(path) {
  return route.path === path || (path !== '/' && route.path.startsWith(path))
}
</script>

<template>
  <aside class="c-sidebar" :class="{ 'is-open': uiStore.isSidebarOpen }">
    <nav class="c-sidebar__nav" aria-label="Primary">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="c-sidebar__link"
        :class="{ 'is-active': isActive(link.to) }"
        @click="handleNavigate"
      >
        <span class="c-sidebar__icon">{{ link.label.slice(0, 1) }}</span>
        <span>{{ link.label }}</span>
      </RouterLink>
    </nav>

    <footer class="c-sidebar__footer">
      <small>&copy; {{ currentYear }} VueLab</small>
    </footer>
  </aside>
</template>

<style lang="scss" scoped>
.c-sidebar {
  position: static;
  height: 100%;
  overflow-y: auto;
  border: 1px solid var(--color-border);
  border-radius: 2rem;
  background: linear-gradient(
    180deg,
    rgba(24, 33, 51, 0.94),
    rgba(17, 24, 39, 0.96)
  );
  box-shadow: var(--shadow-soft);
  padding: 0 var(--space-3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 12;
}

.c-sidebar__nav {
  display: grid;
  gap: 1rem;
  padding: var(--space-3) 0;
}

.c-sidebar__link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem 1rem;
  border-radius: 1rem;
  border: 1px solid transparent;
  color: var(--color-text);
  transition: all 160ms ease;
}

.c-sidebar__link:hover,
.c-sidebar__link.is-active {
  background: linear-gradient(
    135deg,
    rgba(66, 184, 131, 0.14),
    rgba(53, 73, 94, 0.28)
  );
  border-color: rgba(66, 184, 131, 0.22);
  color: var(--color-heading);
}

.c-sidebar__icon {
  width: 2.8rem;
  height: 2.8rem;
  display: inline-grid;
  place-items: center;
  border-radius: 0.8rem;
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-primary);
  font-size: 1.2rem;
  font-weight: 700;
}

.c-sidebar__footer {
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-3);
  display: grid;
  gap: 0.8rem;
  padding: var(--space-3) 0;
  text-align: center;
}

.c-sidebar__footer small {
  color: var(--color-text-muted);
}
</style>
