import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import { useUiStore } from './uiStore'

describe('ui store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('toggles sidebar visibility', () => {
    const store = useUiStore()

    expect(store.isSidebarOpen).toBe(false)
    store.toggleSidebar()
    expect(store.isSidebarOpen).toBe(true)
  })
})
