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

<style lang="scss" scoped>
.c-alert {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: 1.4rem;
  border: 1px solid var(--color-border);
}

.c-alert--success {
  background: rgba(66, 184, 131, 0.12);
}

.c-alert__title {
  display: block;
  margin-bottom: 0.6rem;
  color: var(--color-heading);
}

.c-alert__close {
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}
</style>
