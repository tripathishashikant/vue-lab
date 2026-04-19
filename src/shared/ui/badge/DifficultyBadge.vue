<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <span class="c-badge" :class="`c-badge--${label.toLowerCase()}`">{{
    label
  }}</span>
</template>
