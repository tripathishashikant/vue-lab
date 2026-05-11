<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <article class="c-card">
    <header class="c-card__header">
      <div>
        <h3 class="c-card__title">{{ title }}</h3>
        <p v-if="description" class="c-card__description">{{ description }}</p>
      </div>
      <slot name="meta" />
    </header>

    <div class="c-card__body">
      <slot />
    </div>

    <footer v-if="$slots.footer" class="c-card__footer">
      <slot name="footer" />
    </footer>
  </article>
</template>

<style lang="scss" scoped>
.c-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, rgba(36, 48, 70, 0.92), rgba(24, 33, 51, 0.94));
  box-shadow: var(--shadow-soft);
  padding: var(--space-4);
  transition: transform 200ms var(--ease-out),
  box-shadow 200ms var(--ease-out),
  border-color 200ms var(--ease-out);
}

.c-card__header {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  align-items: flex-start;
}

.c-card__description {
  margin-top: 0.8rem;
}

.c-card__body {
  margin-top: var(--space-4);
}

.c-card__footer {
  margin-top: var(--space-4);
}

.c-card:active {
  transform: scale(0.98);
}
</style>
