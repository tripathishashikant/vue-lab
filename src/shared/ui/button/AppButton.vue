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

<style lang="scss" scoped>
.c-button {
  border: 0;
  border-radius: 1.4rem;
  padding: 1.2rem 1.8rem;
  cursor: pointer;
  color: var(--color-heading);
  transition: transform 160ms var(--ease-out),
  background-color 160ms var(--ease-out),
  border-color 160ms var(--ease-out);
}

.c-button:hover {
  transform: translateY(-0.1rem);
}

.c-button:active {
  transform: scale(0.97);
}

.c-button--primary {
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-primary-strong)
  );
  box-shadow: 0 1.2rem 2.4rem rgba(66, 184, 131, 0.22);
  color: #08131d;
  font-weight: 700;
}

.c-button--secondary {
  background: linear-gradient(135deg, var(--color-accent), #47627d);
}

.c-button--ghost {
  background: rgba(31, 41, 55, 0.7);
  border: 1px solid var(--color-border);
}

.c-button--sm {
  padding: 1rem 1.4rem;
  font-size: 1.4rem;
}
</style>
