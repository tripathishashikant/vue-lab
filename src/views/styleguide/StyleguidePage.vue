<script setup>
import { ref } from 'vue'

import AppAlert from '@/shared/ui/alert/AppAlert.vue'
import DifficultyBadge from '@/shared/ui/badge/DifficultyBadge.vue'
import AppButton from '@/shared/ui/button/AppButton.vue'
import ContentCard from '@/shared/ui/card/ContentCard.vue'
import CodePanel from '@/shared/ui/code/CodePanel.vue'
import AppInput from '@/shared/ui/input/AppInput.vue'
import AppLoader from '@/shared/ui/loader/AppLoader.vue'
import VueLabLogo from '@/shared/ui/logo/VueLabLogo.vue'
import AppModal from '@/shared/ui/modal/AppModal.vue'
import AppTable from '@/shared/ui/table/AppTable.vue'
import AppTabs from '@/shared/ui/tabs/AppTabs.vue'
import StyleguideSection from '@/shared/ui/styleguide/StyleguideSection.vue'

const inputValue = ref('VueLab')
const alertVisible = ref(true)
const isModalOpen = ref(false)

const tabItems = [
  { key: 'tokens', label: 'Tokens' },
  { key: 'usage', label: 'Usage' },
]

const columns = [
  { key: 'name', title: 'Example' },
  { key: 'type', title: 'Type' },
]

const rows = [
  { name: 'Reactive State', type: 'Reactivity' },
  { name: 'Pinia Counter', type: 'State Management' },
]

const sampleCode = `const learningPath = ['fundamentals', 'reactivity', 'pinia']`
</script>

<template>
  <div class="p-styleguide">
    <header class="p-styleguide__header">
      <p class="p-styleguide__eyebrow">Shared UI Surface</p>
      <h1>VueLab Styleguide</h1>
      <p>
        Reference every reusable building block in the same dark Vue-first
        visual system.
      </p>
    </header>

    <div class="p-styleguide__grid">
      <StyleguideSection title="Buttons">
        <div class="p-styleguide__demo-row">
          <AppButton>Primary</AppButton>
          <AppButton variant="secondary">Secondary</AppButton>
          <AppButton variant="ghost">Ghost</AppButton>
        </div>
      </StyleguideSection>

      <StyleguideSection title="Inputs">
        <AppInput
          id="styleguide-input"
          v-model="inputValue"
          label="Lesson name"
        />
      </StyleguideSection>

      <StyleguideSection title="Alerts">
        <AppAlert
          v-if="alertVisible"
          title="Heads up"
          variant="success"
          @close="alertVisible = false"
        >
          Styleguide components should mirror production usage, not isolated
          abstractions.
        </AppAlert>
      </StyleguideSection>

      <StyleguideSection title="Badges">
        <div class="p-styleguide__demo-row">
          <DifficultyBadge label="Easy" />
          <DifficultyBadge label="Medium" />
          <DifficultyBadge label="Hard" />
        </div>
      </StyleguideSection>

      <StyleguideSection title="Cards">
        <ContentCard
          title="Example Card"
          description="Cards frame lessons and metadata."
        >
          <p>
            Use slots to extend the footer or supporting content without
            widening the prop API.
          </p>
        </ContentCard>
      </StyleguideSection>

      <StyleguideSection title="Tabs">
        <AppTabs :tabs="tabItems">
          <template #tokens>
            <p>
              Tabs work well when there is a small, stable set of content modes.
            </p>
          </template>
          <template #usage>
            <p>
              The example detail screen uses the same tab primitive for Example,
              Code, and Explanation.
            </p>
          </template>
        </AppTabs>
      </StyleguideSection>

      <StyleguideSection title="Table">
        <AppTable :columns="columns" :rows="rows" />
      </StyleguideSection>

      <StyleguideSection title="Code">
        <CodePanel :code="sampleCode" />
      </StyleguideSection>

      <StyleguideSection title="Loader">
        <AppLoader />
      </StyleguideSection>

      <StyleguideSection title="Logo">
        <VueLabLogo />
      </StyleguideSection>

      <StyleguideSection title="Modal">
        <AppButton @click="isModalOpen = true">Open Modal</AppButton>
        <AppModal v-model="isModalOpen" title="VueLab Modal">
          <p>
            Use the modal for secondary flows, confirmations, or supplemental
            teaching notes.
          </p>
        </AppModal>
      </StyleguideSection>
    </div>
  </div>
</template>
