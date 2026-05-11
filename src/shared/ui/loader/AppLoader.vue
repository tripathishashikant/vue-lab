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

<style lang="scss" scoped>
.c-loader {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  color: var(--color-text-muted);
}

.c-loader__dot {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: var(--color-primary);
  animation: pulse 1s infinite ease-in-out;
}

.c-loader__dot:nth-child(2) {
  animation-delay: 0.12s;
}

.c-loader__dot:nth-child(3) {
  animation-delay: 0.24s;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.4;
    transform: scale(0.92);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
