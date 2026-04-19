import { computed } from 'vue'
import { defineStore } from 'pinia'

import { dashboardContent } from '@/data/dashboard'
import { examples } from '@/data/examples'
import { sections } from '@/data/sections'

export const useCatalogStore = defineStore('catalog', () => {
  const orderedSections = computed(() =>
    [...sections].sort((a, b) => a.order - b.order)
  )

  const examplesBySection = computed(() =>
    orderedSections.value.map((section) => ({
      ...section,
      examples: examples.filter((example) => example.sectionId === section.id),
    }))
  )

  function getSectionById(sectionId) {
    return orderedSections.value.find((section) => section.id === sectionId)
  }

  function getExamplesForSection(sectionId) {
    return examples.filter((example) => example.sectionId === sectionId)
  }

  function getExample(sectionId, exampleSlug) {
    return examples.find(
      (example) =>
        example.sectionId === sectionId && example.slug === exampleSlug
    )
  }

  function getFeaturedExamples() {
    return dashboardContent.featuredIds
      .map((exampleId) => examples.find((example) => example.id === exampleId))
      .filter(Boolean)
  }

  function getAdjacentExamples(sectionId, exampleSlug) {
    const scopedExamples = getExamplesForSection(sectionId)
    const currentIndex = scopedExamples.findIndex(
      (example) => example.slug === exampleSlug
    )

    return {
      previous: currentIndex > 0 ? scopedExamples[currentIndex - 1] : null,
      next:
        currentIndex >= 0 && currentIndex < scopedExamples.length - 1
          ? scopedExamples[currentIndex + 1]
          : null,
    }
  }

  return {
    dashboardContent,
    examples,
    orderedSections,
    examplesBySection,
    getSectionById,
    getExamplesForSection,
    getExample,
    getFeaturedExamples,
    getAdjacentExamples,
  }
})
