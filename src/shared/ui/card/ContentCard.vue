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
