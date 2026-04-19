<script setup>
import { ref } from 'vue'

const status = ref('idle')

async function loadStatus() {
  status.value = 'loading'
  await new Promise((resolve) => setTimeout(resolve, 600))
  status.value = 'ready'
}
</script>

<template>
  <div class="demo demo--stack">
    <div class="demo__row">
      <span class="demo__label">Composable status</span>
      <strong class="demo__value">{{ status }}</strong>
    </div>
    <button class="c-button c-button--primary c-button--md" @click="loadStatus">
      Run Async Flow
    </button>
  </div>
</template>
