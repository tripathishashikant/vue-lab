<script setup>
defineProps({
  variant: {
    type: String,
    default: 'info',
  },
  title: {
    type: String,
    default: '',
  },
})

defineEmits(['close'])
</script>

<template>
  <div class="c-alert" :class="`c-alert--${variant}`">
    <div>
      <strong v-if="title" class="c-alert__title">{{ title }}</strong>
      <div class="c-alert__content">
        <slot />
      </div>
    </div>
    <button class="c-alert__close" type="button" @click="$emit('close')">
      Close
    </button>
  </div>
</template>
