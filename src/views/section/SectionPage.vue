<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import AppBreadcrumb from '@/shared/ui/breadcrumb/AppBreadcrumb.vue'
import ContentCard from '@/shared/ui/card/ContentCard.vue'
import DifficultyBadge from '@/shared/ui/badge/DifficultyBadge.vue'
import { useCatalogStore } from '@/stores/catalogStore'

const route = useRoute()
const catalogStore = useCatalogStore()

const section = computed(() =>
  catalogStore.getSectionById(route.meta.sectionId)
)
const sectionExamples = computed(() =>
  catalogStore.getExamplesForSection(route.meta.sectionId)
)
const breadcrumbItems = computed(() => [
  { label: 'Dashboard', to: '/' },
  { label: section.value?.title ?? 'Section' },
])
</script>

<template>
  <div v-if="section" class="p-section">
    <AppBreadcrumb :items="breadcrumbItems" />
    <header class="p-section__header">
      <p class="p-section__eyebrow">{{ section.shortTitle }}</p>
      <h1>{{ section.title }} Examples</h1>
      <p>{{ section.description }}</p>
    </header>

    <section class="p-section__grid">
      <ContentCard
        v-for="example in sectionExamples"
        :key="example.id"
        :title="example.title"
        :description="example.description"
      >
        <template #meta>
          <DifficultyBadge :label="example.difficulty" />
        </template>

        <ul class="p-section__concept-list">
          <li v-for="concept in example.concepts" :key="concept">
            {{ concept }}
          </li>
        </ul>

        <template #footer>
          <RouterLink
            :to="`/${section.slug}/${example.slug}`"
            class="c-link-button"
          >
            View Example
          </RouterLink>
        </template>
      </ContentCard>
    </section>
  </div>
</template>
