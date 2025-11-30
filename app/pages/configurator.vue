<template>
  <!-- Full-screen, non-scrollable configurator page with in-page header -->
  <div :data-model="modelId" class="h-screen overflow-hidden flex flex-col">
    <!-- Moved header inside the page to avoid layout-induced scrolling -->
    <cfg-header class="shrink-0"/>

    <main class="relative flex-1 h-0 w-full flex flex-row overflow-hidden">
      <!-- Background image spanning entire configurator width (behind sidebar too) -->
      <cfg-background-image :active-section-key="activeSectionKey" :model-id="modelId"/>
      <!-- Left main configuration area -->
      <section class="flex-1 h-full overflow-hidden p-6 flex flex-col">
        <!-- Top tabs / controls -->
        <cfg-tab-slider v-model="selectedCarousel"/>
        <!-- Add your main configurator content below; keep overflow handling inside subsections if needed -->
      </section>

      <!-- Right sidescroller column -->
      <aside class="h-full shrink-0 w-[700px]">
        <cfg-sidescroller v-model:active-index="selectedCarousel" :model-id="modelId"/>
      </aside>
    </main>
  </div>

</template>

<script lang="ts" setup>
import {computed, onMounted, ref, watch} from 'vue'
import CfgSidescroller from "~/components/configurator/cfg-sidescroller.vue";
import CfgTabSlider from "~/components/configurator/cfg-tab-slider.vue";
import CfgHeader from "~/components/configurator/cfg-header.vue";
import CfgBackgroundImage from "~/components/configurator/cfg-background-image.vue";
// Use a stable relative path to avoid IDE/TS alias resolution issues
import {setInitialValues} from '~~/composables/setInitialValues'

definePageMeta({
  layout: 'configurator-layout'
})

const modelId = computed(() => (useRoute().query.model as string) || '')

const selectedCarousel = ref(0)

// Keep section keys in sync with cfg-sidescroller labels order
const sectionKeys = [
  'engine',
  'color',
  'rims',
  'interieur',
  'packages',
  'assistance',
  'accessories',
  'services',
  'overview',
]

const activeSectionKey = computed(() => sectionKeys[selectedCarousel.value] || 'engine')

onMounted(() => {
  watch(modelId, id => {
    if (id) setInitialValues(id)
  }, {immediate: true})
})


</script>

<style>
</style>