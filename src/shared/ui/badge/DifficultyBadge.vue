<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <span class="c-badge" :class="`c-badge--${label.toLowerCase()}`">
    {{ label }}
  </span>
</template>

<style lang="scss" scoped>
.c-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999rem;
  padding: 0.7rem 1.2rem;
  font-size: 1.3rem;
  font-weight: 700;
}

.c-badge--easy,
.c-badge--success {
  background: rgba(66, 184, 131, 0.18);
  color: #94f0c8;
}

.c-badge--medium,
.c-badge--info {
  background: rgba(96, 165, 250, 0.18);
  color: #b8d8ff;
}

.c-badge--hard {
  background: rgba(248, 113, 113, 0.18);
  color: #fecaca;
}
</style>
