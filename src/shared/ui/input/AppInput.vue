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
