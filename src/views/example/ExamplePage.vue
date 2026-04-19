<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import AppBreadcrumb from '@/shared/ui/breadcrumb/AppBreadcrumb.vue'
import CodePanel from '@/shared/ui/code/CodePanel.vue'
import DifficultyBadge from '@/shared/ui/badge/DifficultyBadge.vue'
import AppTabs from '@/shared/ui/tabs/AppTabs.vue'
import { useCatalogStore } from '@/stores/catalogStore'
import NotFoundPage from '@/views/notFound/NotFoundPage.vue'

const route = useRoute()
const catalogStore = useCatalogStore()

const section = computed(() =>
  catalogStore.getSectionById(route.meta.sectionId)
)
const example = computed(() =>
  catalogStore.getExample(route.meta.sectionId, route.params.exampleSlug)
)
const adjacentExamples = computed(() =>
  catalogStore.getAdjacentExamples(
    route.meta.sectionId,
    route.params.exampleSlug
  )
)
const breadcrumbItems = computed(() => [
  { label: 'Dashboard', to: '/' },
  {
    label: section.value?.title ?? 'Section',
    to: `/${section.value?.slug ?? ''}`,
  },
  { label: example.value?.title ?? 'Example' },
])
const tabs = [
  { key: 'example', label: 'Example' },
  { key: 'code', label: 'Code' },
  { key: 'explanation', label: 'Explanation' },
]
</script>

<template>
  <div v-if="section && example" class="p-example">
    <div class="p-example__main">
      <AppBreadcrumb :items="breadcrumbItems" />
      <header class="p-example__header">
        <div>
          <p class="p-example__eyebrow">{{ section.title }}</p>
          <h1>{{ example.title }}</h1>
          <p>{{ example.description }}</p>
        </div>
        <DifficultyBadge :label="example.difficulty" />
      </header>

      <AppTabs :tabs="tabs">
        <template #example>
          <section class="p-example__panel">
            <component :is="example.demoComponent" />
          </section>
        </template>

        <template #code>
          <section class="p-example__panel">
            <CodePanel :code="example.code" />
          </section>
        </template>

        <template #explanation>
          <section class="p-example__panel">
            <p>{{ example.explanation }}</p>
          </section>
        </template>
      </AppTabs>
    </div>

    <aside class="p-example__aside">
      <section class="p-example__meta-card">
        <h2>About This Example</h2>
        <p>{{ example.description }}</p>
      </section>

      <section class="p-example__meta-card">
        <h2>Concepts</h2>
        <ul class="p-example__concept-list">
          <li v-for="concept in example.concepts" :key="concept">
            {{ concept }}
          </li>
        </ul>
      </section>

      <section class="p-example__meta-card">
        <h2>Continue Learning</h2>
        <div class="p-example__nav">
          <RouterLink
            v-if="adjacentExamples.previous"
            :to="`/${section.slug}/${adjacentExamples.previous.slug}`"
            class="c-link-button c-link-button--ghost"
          >
            Previous
          </RouterLink>
          <RouterLink
            v-if="adjacentExamples.next"
            :to="`/${section.slug}/${adjacentExamples.next.slug}`"
            class="c-link-button"
          >
            Next
          </RouterLink>
        </div>
      </section>
    </aside>
  </div>
  <NotFoundPage v-else />
</template>
