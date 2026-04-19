<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <nav class="c-breadcrumb" aria-label="Breadcrumb">
    <template v-for="(item, index) in items" :key="item.label">
      <RouterLink v-if="item.to" class="c-breadcrumb__link" :to="item.to">{{
        item.label
      }}</RouterLink>
      <span v-else class="c-breadcrumb__current">{{ item.label }}</span>
      <span v-if="index < items.length - 1" class="c-breadcrumb__divider"
        >/</span
      >
    </template>
  </nav>
</template>
