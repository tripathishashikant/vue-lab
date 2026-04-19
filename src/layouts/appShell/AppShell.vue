<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { RouterView } from 'vue-router'

import AppHeader from '@/shared/shell/AppHeader.vue'
import AppSidebar from '@/shared/shell/AppSidebar.vue'
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()

function syncSidebar() {
  if (window.innerWidth >= 960) {
    uiStore.openSidebar()
    return
  }

  uiStore.closeSidebar()
}

onMounted(() => {
  syncSidebar()
  window.addEventListener('resize', syncSidebar)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', syncSidebar)
})
</script>

<template>
  <div class="l-shell">
    <AppHeader />
    <div class="l-shell__body">
      <AppSidebar />
      <div
        v-if="uiStore.isSidebarOpen"
        class="l-shell__overlay"
        @click="uiStore.closeSidebar"
      />
      <main class="l-shell__content">
        <RouterView />
      </main>
    </div>
  </div>
</template>
