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
