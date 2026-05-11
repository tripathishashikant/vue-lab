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

<style lang="scss" scoped>
.c-modal {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 40;
}

.c-modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.72);
}

.c-modal__dialog {
  position: relative;
  width: min(56rem, calc(100vw - 3.2rem));
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: linear-gradient(
    180deg,
    rgba(31, 41, 55, 0.98),
    rgba(17, 24, 39, 0.98)
  );
  padding: var(--space-4);
  box-shadow: var(--shadow-soft);
}

.c-modal__header,
.c-modal__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.c-modal__body {
  margin: var(--space-4) 0;
}

.c-modal__close {
  border: 0;
  background: transparent;
  color: var(--color-heading);
  cursor: pointer;
}
</style>
