<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const doubleCount = computed(() => count.value * 2)

function increment() {
  count.value += 1
}
</script>

<template>
  <div class="demo demo--stack">
    <div class="demo__row">
      <span class="demo__label">Store count</span>
      <strong class="demo__value">{{ count }}</strong>
    </div>
    <div class="demo__row">
      <span class="demo__label">Derived total</span>
      <strong class="demo__value">{{ doubleCount }}</strong>
    </div>
    <button class="c-button c-button--primary c-button--md" @click="increment">
      Commit Increment
    </button>
  </div>
</template>
