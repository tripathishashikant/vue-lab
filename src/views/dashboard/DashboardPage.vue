<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import { sections } from '@/data/sections'
import AppButton from '@/shared/ui/button/AppButton.vue'
import ContentCard from '@/shared/ui/card/ContentCard.vue'
import DifficultyBadge from '@/shared/ui/badge/DifficultyBadge.vue'
import { useCatalogStore } from '@/stores/catalogStore'

const catalogStore = useCatalogStore()

const featuredExamples = computed(() => catalogStore.getFeaturedExamples())
</script>

<template>
  <div class="p-dashboard">
    <section class="p-dashboard__hero">
      <p class="p-dashboard__eyebrow">
        {{ catalogStore.dashboardContent.eyebrow }}
      </p>
      <h1 class="p-dashboard__title">
        {{ catalogStore.dashboardContent.title }}
      </h1>
      <p class="p-dashboard__subtitle">
        {{ catalogStore.dashboardContent.subtitle }}
      </p>
      <div class="p-dashboard__actions">
        <RouterLink :to="catalogStore.dashboardContent.primaryCta.to">
          <AppButton>{{
            catalogStore.dashboardContent.primaryCta.label
          }}</AppButton>
        </RouterLink>
        <RouterLink :to="catalogStore.dashboardContent.secondaryCta.to">
          <AppButton variant="secondary">{{
            catalogStore.dashboardContent.secondaryCta.label
          }}</AppButton>
        </RouterLink>
      </div>
    </section>

    <section class="p-dashboard__featured">
      <ContentCard
        v-for="example in featuredExamples"
        :key="example.id"
        :title="example.title"
        :description="example.description"
      >
        <template #meta>
          <DifficultyBadge :label="example.difficulty" />
        </template>
        <p class="p-dashboard__concepts">{{ example.concepts.join(' / ') }}</p>
        <template #footer>
          <RouterLink
            :to="`/${example.sectionId}/${example.slug}`"
            class="c-link-button"
          >
            Open Example
          </RouterLink>
        </template>
      </ContentCard>
    </section>

    <section class="p-dashboard__roadmap">
      <div>
        <strong>{{ catalogStore.dashboardContent.roadmap.title }}</strong>
        <p>{{ catalogStore.dashboardContent.roadmap.body }}</p>
      </div>
      <RouterLink
        :to="catalogStore.dashboardContent.roadmap.to"
        class="c-link-button"
      >
        {{ catalogStore.dashboardContent.roadmap.label }}
      </RouterLink>
    </section>

    <section class="p-dashboard__sections">
      <article
        v-for="section in sections"
        :key="section.id"
        class="p-dashboard__section-card"
      >
        <span class="p-dashboard__section-icon">{{ section.icon }}</span>
        <div>
          <h2>{{ section.title }}</h2>
          <p>{{ section.description }}</p>
        </div>
        <RouterLink
          :to="`/${section.slug}`"
          class="c-link-button c-link-button--ghost"
        >
          Browse
        </RouterLink>
      </article>
    </section>
  </div>
</template>
