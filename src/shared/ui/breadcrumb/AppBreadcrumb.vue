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

<style lang="scss" scoped>
.c-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
  color: var(--color-text-muted);
}

.c-breadcrumb__link {
  color: var(--color-text);
}
</style>
