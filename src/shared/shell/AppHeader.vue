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
