<script setup>
import { ref, watch } from 'vue'

const number = ref(6)
const doubled = ref(number.value * 2)
const message = ref('Waiting for changes')

watch(number, (nextValue) => {
  doubled.value = nextValue * 2
  message.value = `Updated derived state for ${nextValue}`
})
</script>

<template>
  <div class="demo demo--stack">
    <label class="demo__field">
      <span class="demo__label">Reactive input</span>
      <input v-model="number" class="demo__input" type="number" min="0" />
    </label>
    <div class="demo__row">
      <span class="demo__label">Double</span>
      <strong class="demo__value">{{ doubled }}</strong>
    </div>
    <p class="demo__text">{{ message }}</p>
  </div>
</template>
