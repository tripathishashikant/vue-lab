import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import { useCatalogStore } from './catalogStore'

describe('catalog store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('returns featured examples in dashboard order', () => {
    const store = useCatalogStore()

    expect(store.getFeaturedExamples().map((example) => example.id)).toEqual([
      'reactive-state',
      'component-props',
      'watchers-example',
    ])
  })

  it('finds adjacent examples within a section', () => {
    const store = useCatalogStore()
    const adjacent = store.getAdjacentExamples('reactivity', 'watchers-example')

    expect(adjacent.previous?.id).toBe('reactive-state')
    expect(adjacent.next).toBeNull()
  })
})
