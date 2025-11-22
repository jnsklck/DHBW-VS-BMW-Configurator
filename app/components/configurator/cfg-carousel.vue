<template>
  <UCarousel
      v-slot="{ item }"
      :items="items"
      :ui="{ item: 'basis-[70%] transition-opacity [&:not(.is-snapped)]:opacity-10' }"
      arrows
      class="mx-auto max-w-sm"
  >
    <!-- Each slide contains a cfg-card. All cards share the same body content via the default slot. -->
    <cfg-card
        :key="item"
        :button-link="buttonLink"
        :button-text="buttonText"
        :headline="headline"
        :price="price"
    >
      <slot/>
    </cfg-card>
  </UCarousel>
</template>


<script lang="ts" setup>
import CfgCard from '~/components/configurator/cfg-card.vue'

const props = defineProps({
  // Cfg-Card Information
  count: {type: Number, default: 1},
  headline: {type: String, default: ''},
  price: {type: String, default: ''},
  buttonText: {type: String, default: ''},
  buttonLink: {type: String, default: ''},
})

const items = computed(() => Array.from({length: Math.max(1, props.count)}, (_, i) => i))
</script>