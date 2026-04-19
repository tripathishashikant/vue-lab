import { describe, expect, it } from 'vitest'

import { buildRoutes, createMemoryAppRouter } from './index'

describe('app router', () => {
  it('includes explicit section and styleguide routes', () => {
    const routes = buildRoutes()
    const shellChildren = routes[0].children
    const paths = shellChildren.map((route) => route.path)

    expect(paths).toContain('reactivity')
    expect(paths).toContain('styleguide')
  })

  it('resolves nested example routes', async () => {
    const router = createMemoryAppRouter()

    await router.push('/reactivity/watchers-example')

    expect(router.currentRoute.value.meta.sectionId).toBe('reactivity')
    expect(router.currentRoute.value.params.exampleSlug).toBe(
      'watchers-example'
    )
  })
})
