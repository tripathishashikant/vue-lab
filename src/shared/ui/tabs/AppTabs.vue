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
