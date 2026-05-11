<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section class="c-styleguide-section">
    <h3 class="c-styleguide-section__title">{{ title }}</h3>
    <div class="c-styleguide-section__body">
      <slot />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.c-styleguide-section {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
  padding: var(--space-4);
}

.c-styleguide-section__title {
  margin-bottom: var(--space-3);
}

.c-styleguide-section__body {
  display: grid;
  gap: var(--space-3);
}
</style>
