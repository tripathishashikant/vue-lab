import { markRaw } from 'vue'

import ComposableDemo from '@/features/demos/ComposableDemo.vue'
import EventHandlingDemo from '@/features/demos/EventHandlingDemo.vue'
import PiniaDemo from '@/features/demos/PiniaDemo.vue'
import PropsDemo from '@/features/demos/PropsDemo.vue'
import ReactiveStateDemo from '@/features/demos/ReactiveStateDemo.vue'
import RoutingDemo from '@/features/demos/RoutingDemo.vue'
import WatchersDemo from '@/features/demos/WatchersDemo.vue'

export const examples = [
  {
    id: 'event-handling',
    slug: 'event-handling',
    sectionId: 'fundamentals',
    title: 'Event Handling',
    description:
      'Wire up user actions with methods, refs, and declarative templates.',
    difficulty: 'Easy',
    concepts: ['v-on', 'ref', 'methods'],
    code: `import { ref } from 'vue'\n\nconst count = ref(0)\n\nfunction increment() {\n  count.value += 1\n}`,
    explanation:
      'Start with a tiny interaction loop: user intent enters through a click handler, state changes with refs, and the template reacts automatically.',
    demoComponent: markRaw(EventHandlingDemo),
  },
  {
    id: 'reactive-state',
    slug: 'reactive-state',
    sectionId: 'reactivity',
    title: 'Reactive State',
    description:
      'Model local state with refs and computed values that stay in sync.',
    difficulty: 'Easy',
    concepts: ['ref', 'computed', 'template expressions'],
    code: `import { computed, ref } from 'vue'\n\nconst amount = ref(42)\nconst doubled = computed(() => amount.value * 2)`,
    explanation:
      'This example shows the heart of Vue: plain state, tiny derived state, and templates that stay current without manual DOM work.',
    demoComponent: markRaw(ReactiveStateDemo),
  },
  {
    id: 'watchers-example',
    slug: 'watchers-example',
    sectionId: 'reactivity',
    title: 'Watchers Example',
    description:
      'Respond to value changes when you need side effects or synchronization.',
    difficulty: 'Medium',
    concepts: ['watch', 'side effects', 'derived sync'],
    code: `import { ref, watch } from 'vue'\n\nconst number = ref(6)\nconst doubled = ref(number.value * 2)\n\nwatch(number, (nextValue) => {\n  doubled.value = nextValue * 2\n})`,
    explanation:
      'Use a watcher when a state change needs to trigger an effect outside the template itself, such as syncing analytics, storage, or companion state.',
    demoComponent: markRaw(WatchersDemo),
  },
  {
    id: 'component-props',
    slug: 'component-props',
    sectionId: 'components',
    title: 'Component Props',
    description:
      'Pass data into a reusable child component and keep the API obvious.',
    difficulty: 'Medium',
    concepts: ['props', 'slots', 'component APIs'],
    code: `defineProps({\n  title: {\n    type: String,\n    required: true,\n  },\n  tone: {\n    type: String,\n    default: 'default',\n  },\n})`,
    explanation:
      'Good component design starts with a narrow prop surface and clear content slots. That makes each component reusable without turning it into a grab bag.',
    demoComponent: markRaw(PropsDemo),
  },
  {
    id: 'route-layouts',
    slug: 'route-layouts',
    sectionId: 'routing',
    title: 'Route Layouts',
    description:
      'Use nested routes to preserve layout context while page content swaps.',
    difficulty: 'Medium',
    concepts: ['nested routes', 'RouterView', 'route records'],
    code: `{\n  path: '/reactivity',\n  component: RouterView,\n  children: [\n    { path: '', component: SectionPage },\n    { path: ':exampleSlug', component: ExamplePage },\n  ],\n}`,
    explanation:
      'Nested routes are how this project keeps the shell stable while the section landing page and example detail page render inside the same right-side panel.',
    demoComponent: markRaw(RoutingDemo),
  },
  {
    id: 'pinia-counter',
    slug: 'pinia-counter',
    sectionId: 'state-management',
    title: 'Pinia Counter',
    description:
      'Share state across components with a small store and focused actions.',
    difficulty: 'Easy',
    concepts: ['Pinia', 'actions', 'shared state'],
    code: `export const useCounterStore = defineStore('counter', () => {\n  const count = ref(0)\n  const doubleCount = computed(() => count.value * 2)\n\n  function increment() {\n    count.value += 1\n  }\n\n  return { count, doubleCount, increment }\n})`,
    explanation:
      'Pinia works best when stores stay intentional: shared state, explicit actions, and derived values that multiple parts of the app can rely on.',
    demoComponent: markRaw(PiniaDemo),
  },
  {
    id: 'use-fetch-composable',
    slug: 'use-fetch-composable',
    sectionId: 'advanced',
    title: 'Composable Fetch',
    description:
      'Extract repeatable async behavior into a composable you can reuse.',
    difficulty: 'Hard',
    concepts: ['composables', 'async state', 'reusability'],
    code: `export function useLessonStatus() {\n  const status = ref('idle')\n\n  async function load() {\n    status.value = 'loading'\n    await new Promise((resolve) => setTimeout(resolve, 500))\n    status.value = 'ready'\n  }\n\n  return { status, load }\n}`,
    explanation:
      'Composables let you move behavior out of large components while keeping Vue primitives in play. They are ideal for async flows, shared UI logic, and state orchestration.',
    demoComponent: markRaw(ComposableDemo),
  },
]
