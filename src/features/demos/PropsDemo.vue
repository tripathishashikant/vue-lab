<script setup>
import { computed, ref } from 'vue'

const selectedTone = ref('success')

const toneCopy = computed(() =>
  selectedTone.value === 'success'
    ? 'Reusable UI stays clear when props describe intent.'
    : 'Components stay flexible when content moves through slots.'
)
</script>

<template>
  <div class="demo demo--stack">
    <label class="demo__field">
      <span class="demo__label">Component tone</span>
      <select v-model="selectedTone" class="demo__input">
        <option value="success">Success</option>
        <option value="info">Info</option>
      </select>
    </label>
    <div class="demo__panel">
      <span class="c-badge" :class="`c-badge--${selectedTone}`">{{
        selectedTone
      }}</span>
      <p class="demo__text">{{ toneCopy }}</p>
    </div>
  </div>
</template>
