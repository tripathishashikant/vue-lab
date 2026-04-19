import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const isSidebarOpen = ref(false)

  const sidebarLabel = computed(() =>
    isSidebarOpen.value ? 'Close menu' : 'Open menu'
  )

  function openSidebar() {
    isSidebarOpen.value = true
  }

  function closeSidebar() {
    isSidebarOpen.value = false
  }

  function toggleSidebar() {
    isSidebarOpen.value = !isSidebarOpen.value
  }

  return {
    isSidebarOpen,
    sidebarLabel,
    openSidebar,
    closeSidebar,
    toggleSidebar,
  }
})
