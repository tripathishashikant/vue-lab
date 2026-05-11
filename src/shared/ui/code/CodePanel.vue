<script setup>
import Prism from 'prismjs'
import 'prismjs/components/prism-javascript'
import { computed } from 'vue'

const props = defineProps({
  code: {
    type: String,
    required: true,
  },
})

const highlightedCode = computed(() =>
  Prism.highlight(props.code, Prism.languages.javascript, 'javascript')
)
</script>

<template>
  <pre
    class="c-code"
  ><code class="language-javascript" v-html="highlightedCode" /></pre>
</template>

<style lang="scss" scoped>
.c-code {
  overflow: auto;
  border-radius: 1.4rem;
  background: #0b1220;
  border: 1px solid var(--color-border);
  padding: var(--space-4);
}

:deep(.token.keyword) {
  color: #79d6b0;
}

:deep(.token.function) {
  color: #9ec5ff;
}

:deep(.token.string) {
  color: #f9d98c;
}

:deep(.token.operator),
:deep(.token.punctuation) {
  color: #cbd5e1;
}
</style>
