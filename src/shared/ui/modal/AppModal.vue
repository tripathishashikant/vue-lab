<script setup>
import { onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

function closeModal() {
  emit('update:modelValue', false)
}

function onEscape(event) {
  if (event.key === 'Escape') {
    closeModal()
  }
}

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      document.addEventListener('keydown', onEscape)
      return
    }

    document.removeEventListener('keydown', onEscape)
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onEscape)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="c-modal">
      <div class="c-modal__backdrop" @click="closeModal" />
      <div class="c-modal__dialog" role="dialog" aria-modal="true">
        <header class="c-modal__header">
          <h3 class="c-modal__title">{{ title }}</h3>
          <button class="c-modal__close" type="button" @click="closeModal">
            X
          </button>
        </header>
        <div class="c-modal__body">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="c-modal__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>
