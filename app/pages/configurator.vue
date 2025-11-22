<template>
  <div :data-model="modelId">
    <main class="p-6 flex flex-col gap-8">
      <cfg-tab-slider class="mt-12 ml-12"/>
      <!-- Carousel of identical-body cards -->
      <cfg-carousel
          :count="carouselCount"
          :selectable="true"
          button-link="/construction-page"
          button-text="Configure"
          headline="Exterior"
          price="1.250 €"
      >
        <CfgCardBodyImageDescription
            description="Sport package with aerodynamic kit and 20'' wheels."
            image-alt="Random exterior"
            image-src="https://picsum.photos/800/500?random=11"
        />
      </cfg-carousel>

      <!-- 1) Image with description -->
      <cfg-card
          v-model:checked="imageDescSelected"
          :selectable="true"
          button-link="/construction-page"
          button-text="Configure"
          headline="Exterior"
          price="1.250 €"
      >
        <CfgCardBodyImageDescription
            description="Sport package with aerodynamic kit and 20'' wheels."
            image-alt="Random exterior"
            image-src="https://picsum.photos/800/500?random=11"
        />
      </cfg-card>

      <!-- 2) Two rows with 5 small images -->
      <cfg-card
          button-link="/construction-page"
          button-text="Select"
          headline="Rims"
          price="Included"
      >
        <CfgCardBodyImageGrid :images="rimImages"/>
      </cfg-card>

      <!-- 3) Two rows of text -->
      <cfg-card
          button-link="/construction-page"
          button-text="Add"
          headline="Warranty"
          price="+ 299 €"
      >
        <CfgCardBodyTextRows
            header-subtitle="Elektrische Reichweite (WLTP)"
            header-title="bis zu 805 km"
        />
      </cfg-card>
    </main>
  </div>

</template>

<script lang="ts" setup>

import CfgTabSlider from "~/components/configurator/cfg-tab-slider.vue";
import CfgCarousel from "~/components/configurator/cfg-carousel.vue";
import CfgCard from "~/components/configurator/cfg-card.vue";
import CfgCardBodyImageDescription from "~/components/configurator/bodies/cfg-card-body-imageDescription.vue";
import CfgCardBodyImageGrid from "~/components/configurator/bodies/cfg-card-body-imageGrid.vue";
import CfgCardBodyTextRows from "~/components/configurator/bodies/cfg-card-body-textRows.vue";

definePageMeta({
  layout: 'configurator-layout'
})

// Read the selected model from the query parameter: /configurator?model=i5
const route = useRoute()
const modelId = computed(() => (route.query.model as string) || '')

const imageDescSelected = ref(false)
const carouselCount = ref(5)

const rimImages = [
  'https://picsum.photos/128/128?random=21',
  'https://picsum.photos/128/128?random=22',
  'https://picsum.photos/128/128?random=23',
  'https://picsum.photos/128/128?random=24',
  'https://picsum.photos/128/128?random=25',
  'https://picsum.photos/128/128?random=26',
  'https://picsum.photos/128/128?random=27',
  'https://picsum.photos/128/128?random=28',
  'https://picsum.photos/128/128?random=29',
  'https://picsum.photos/128/128?random=30'
]

</script>

<style>
</style>