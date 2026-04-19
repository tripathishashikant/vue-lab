<script setup>
import { computed, ref } from 'vue'

const amount = ref(42)
const doubled = computed(() => amount.value * 2)
</script>

<template>
  <div class="demo demo--stack">
    <label class="demo__field">
      <span class="demo__label">Enter a number</span>
      <input v-model="amount" class="demo__input" type="number" min="0" />
    </label>
    <div class="demo__panel">
      <span class="demo__label">Double</span>
      <strong class="demo__value">{{ doubled }}</strong>
    </div>
  </div>
</template>
