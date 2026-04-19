<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  block: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
})
</script>

<template>
  <button
    :type="type"
    class="c-button"
    :class="[
      `c-button--${variant}`,
      `c-button--${size}`,
      { 'c-button--block': block },
    ]"
  >
    <slot />
  </button>
</template>
