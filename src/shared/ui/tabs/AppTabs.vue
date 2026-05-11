<script setup>
import { ref } from 'vue'

const props = defineProps({
  tabs: {
    type: Array,
    required: true,
  },
})

const activeKey = ref(props.tabs[0]?.key ?? '')
</script>

<template>
  <div class="c-tabs">
    <div class="c-tabs__header" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="c-tabs__tab"
        :class="{ 'is-active': activeKey === tab.key }"
        type="button"
        role="tab"
        @click="activeKey = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="c-tabs__panel">
      <slot :name="activeKey" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.c-tabs {
  display: grid;
  gap: var(--space-4);
}

.c-tabs__header {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.c-tabs__tab {
  border: 1px solid var(--color-border);
  background: rgba(17, 24, 39, 0.72);
  color: var(--color-text);
  border-radius: 1.2rem;
  padding: 1rem 1.6rem;
  cursor: pointer;
}

.c-tabs__tab.is-active {
  color: #08131d;
  background: linear-gradient(135deg, var(--color-primary), #79d6b0);
  border-color: transparent;
}

.c-tabs__panel {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: rgba(17, 24, 39, 0.72);
  padding: var(--space-4);
}
</style>
