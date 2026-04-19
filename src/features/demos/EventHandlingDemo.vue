<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const pulse = computed(() =>
  count.value === 0 ? 'Ready to interact' : 'Momentum is building'
)

function increment() {
  count.value += 1
}

function reset() {
  count.value = 0
}
</script>

<template>
  <div class="demo demo--stack">
    <div class="demo__row">
      <span class="demo__label">Interactions</span>
      <strong class="demo__value">{{ count }}</strong>
    </div>
    <p class="demo__text">{{ pulse }}</p>
    <div class="demo__actions">
      <button
        class="c-button c-button--primary c-button--md"
        @click="increment"
      >
        Increment
      </button>
      <button class="c-button c-button--ghost c-button--md" @click="reset">
        Reset
      </button>
    </div>
  </div>
</template>
