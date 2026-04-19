<script setup>
defineProps({
  label: {
    type: String,
    default: 'Loading content',
  },
})
</script>

<template>
  <div class="c-loader" aria-live="polite">
    <span class="c-loader__dot" />
    <span class="c-loader__dot" />
    <span class="c-loader__dot" />
    <span class="c-loader__label">{{ label }}</span>
  </div>
</template>
