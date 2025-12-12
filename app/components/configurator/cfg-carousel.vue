<template>
  <div class="flex flex-col gap-6">
    <div>
      <span class="title-font">{{ capitalizeFirstLetter(props.sectionLabel) }}</span>
    </div>
    <UCarousel
        v-slot="{ item }"
        :data-model="modelId"
        :data-section="props.sectionLabel"
        :items="items"
        :ui="{ item: 'basis-[70%]' }"
        arrows
        class="mx-auto max-w-lg"
    >
      <cfg-card
          :key="item"
          :button-link="buttonLink"
          :button-text="buttonText"
      >
        <slot/>
      </cfg-card>
    </UCarousel>
  </div>
</template>


<script lang="ts" setup>
import CfgCard from '~/components/configurator/cfg-card.vue'

const props = defineProps({
  // Cfg-Card Information
  count: {type: Number, default: 1},
  headline: {type: String, default: ''},

  buttonText: {type: String, default: ''},
  buttonLink: {type: String, default: ''},

  modelId: {type: String, default: ''},
  sectionLabel: {type: String, default: ''},
})

const items = computed(() => Array.from({length: Math.max(1, props.count)}, (_, i) => i))

function capitalizeFirstLetter(section: string): string {
  return String(section).charAt(0).toUpperCase() + String(section).slice(1);
}

</script>