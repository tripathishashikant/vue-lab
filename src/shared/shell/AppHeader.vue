<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import AppButton from '@/shared/ui/button/AppButton.vue'
import VueLabLogo from '@/shared/ui/logo/VueLabLogo.vue'
import { useCatalogStore } from '@/stores/catalogStore'
import { useUiStore } from '@/stores/uiStore'

const route = useRoute()
const uiStore = useUiStore()
const catalogStore = useCatalogStore()

const currentSection = computed(() => {
  const sectionId = route.meta.sectionId
  return sectionId ? catalogStore.getSectionById(sectionId) : null
})
</script>

<template>
  <header class="c-header">
    <div class="c-header__inner">
      <div class="c-header__brand">
        <AppButton
          class="c-header__menu"
          variant="ghost"
          size="sm"
          :aria-label="uiStore.sidebarLabel"
          @click="uiStore.toggleSidebar"
        >
          Menu
        </AppButton>
        <RouterLink class="c-header__logo-link" to="/">
          <VueLabLogo />
        </RouterLink>
      </div>

      <div class="c-header__meta">
        <span v-if="currentSection" class="c-header__chip">{{
          currentSection.title
        }}</span>
        <RouterLink class="c-header__link" to="/styleguide"
          >Styleguide</RouterLink
        >
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.c-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--color-border);
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(1.2rem);
}

.c-header__inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 1.8rem var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.c-header__brand,
.c-header__meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.c-header__meta {
  padding-right: var(--space-3);
}

.c-header__menu {
  display: none;
}

.c-header__chip,
.c-header__link {
  border: 1px solid var(--color-border);
  border-radius: 999rem;
  background: rgba(31, 41, 55, 0.8);
  color: var(--color-heading);
  padding: 0.9rem 1.4rem;
}

.c-header__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;
}

.c-header__link:hover {
  background: rgba(53, 73, 94, 0.84);
  border-color: var(--color-border-strong);
  transform: translateY(-0.1rem);
}
</style>
