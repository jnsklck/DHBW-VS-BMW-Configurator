<template>
  <!-- Full-screen, non-scrollable configurator page with in-page header -->
  <div :data-model="modelId" class="h-screen overflow-hidden flex flex-col">
    <!-- Moved header inside the page to avoid layout-induced scrolling -->
    <cfg-header class="shrink-0"/>

    <main class="flex-1 h-0 w-full flex flex-row overflow-hidden">
      <!-- Left main configuration area -->
      <section class="flex-1 h-full overflow-hidden p-6 flex flex-col">
        <!-- Top tabs / controls -->
        <cfg-tab-slider v-model="selectedCarousel"/>
        <!-- Add your main configurator content below; keep overflow handling inside subsections if needed -->
      </section>

      <!-- Right sidescroller column -->
      <aside :style="{ width: rightPaneWidth }" class="h-full shrink-0">
        <cfg-sidescroller v-model:active-index="selectedCarousel"/>
      </aside>
    </main>
  </div>

</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import CfgSidescroller from "~/components/configurator/cfg-sidescroller.vue";
import CfgTabSlider from "~/components/configurator/cfg-tab-slider.vue";
import CfgHeader from "~/components/configurator/cfg-header.vue";

definePageMeta({
  layout: 'configurator-layout'
})

// Keep a single page file without using the configurator layout to prevent extra scroll from a layout header

// Read the selected model from the query parameter: /configurator?model=i5
const route = useRoute()
const modelId = computed(() => (route.query.model as string) || '')

// Right pane width (can be adjusted or made responsive later)
const rightPaneWidth = '420px'

// Shared active carousel index between tab slider and sidescroller
const selectedCarousel = ref(0)


</script>

<style>
</style>