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
