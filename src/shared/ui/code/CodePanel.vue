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
