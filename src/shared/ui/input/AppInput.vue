<script setup>
const model = defineModel({
  type: String,
  default: '',
})

defineProps({
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <label class="c-input" :for="id">
    <span v-if="label" class="c-input__label">{{ label }}</span>
    <input
      :id="id"
      v-model="model"
      class="c-input__field"
      :placeholder="placeholder"
    />
    <span v-if="error" class="c-input__error">{{ error }}</span>
  </label>
</template>

<style lang="scss" scoped>
.c-input {
  display: grid;
  gap: 0.8rem;
}

.c-input__label {
  color: var(--color-heading);
  font-weight: 600;
}

.c-input__field {
  width: 100%;
  padding: 1.3rem 1.4rem;
  border-radius: 1.2rem;
  border: 1px solid var(--color-border);
  background: rgba(17, 24, 39, 0.75);
  color: var(--color-heading);
}

.c-input__error {
  color: var(--color-danger);
}
</style>
