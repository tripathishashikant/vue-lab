import {
  createMemoryHistory,
  createRouter,
  createWebHistory,
  RouterView,
} from 'vue-router'

import { sections } from '@/data/sections'
import AppShell from '@/layouts/appShell/AppShell.vue'
import DashboardPage from '@/views/dashboard/DashboardPage.vue'
import ExamplePage from '@/views/example/ExamplePage.vue'
import NotFoundPage from '@/views/notFound/NotFoundPage.vue'
import SectionPage from '@/views/section/SectionPage.vue'
import StyleguidePage from '@/views/styleguide/StyleguidePage.vue'

export function buildRoutes() {
  const sectionRoutes = sections.map((section) => ({
    path: section.slug,
    component: RouterView,
    meta: {
      sectionId: section.id,
    },
    children: [
      {
        path: '',
        name: `${section.id}-section`,
        component: SectionPage,
        meta: {
          sectionId: section.id,
        },
      },
      {
        path: ':exampleSlug',
        name: `${section.id}-example`,
        component: ExamplePage,
        meta: {
          sectionId: section.id,
        },
      },
    ],
  }))

  return [
    {
      path: '/',
      component: AppShell,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: DashboardPage,
        },
        ...sectionRoutes,
        {
          path: 'styleguide',
          name: 'styleguide',
          component: StyleguidePage,
        },
        {
          path: ':pathMatch(.*)*',
          name: 'not-found',
          component: NotFoundPage,
        },
      ],
    },
  ]
}

export function createAppRouter(history) {
  return createRouter({
    history: history ?? createWebHistory(),
    routes: buildRoutes(),
    scrollBehavior() {
      return { top: 0 }
    },
  })
}

export function createMemoryAppRouter() {
  return createAppRouter(createMemoryHistory())
}

const defaultHistory =
  typeof window !== 'undefined' ? createWebHistory() : createMemoryHistory()

const runtimeRouter = createAppRouter(defaultHistory)

export default runtimeRouter
