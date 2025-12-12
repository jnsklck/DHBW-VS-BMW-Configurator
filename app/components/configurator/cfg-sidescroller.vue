<template>
  <div
      ref="sidescroller"
      class="h-full w-full relative"
      tabindex="0"
      @wheel.prevent="onWheel"
      @keydown.up.prevent="goPrev"
      @keydown.down.prevent="goNext"
  >
    <div class="h-full w-full overflow-hidden flex p-11 justify-center">
      <component :is="activeCarousel.component" :key="activeCarousel.key" :model-id="props.modelId"/>
    </div>

    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 select-none">
      <span
          v-for="(c, i) in carousels"
          :key="c.key"
          :class="i === syncedActiveIndex ? 'bg-[var(--color-BMW,theme(colors.blue.600))]' : 'bg-gray-400/50'"
          aria-hidden="true"
          class="h-2 w-2 rounded-full"
      />
    </div>
  </div>
  </template>

<script lang="ts" setup>
import type {Component} from 'vue'
import {computed, onMounted, ref} from 'vue'
import CfgCarouselEngine from '~/components/configurator/sections/cfg-carousel-engine.vue'
import CfgCarouselExteriorColors from '~/components/configurator/sections/cfg-carousel-exterior-colors.vue'
import CfgCarouselRims from '~/components/configurator/sections/cfg-carousel-rims.vue'
import CfgCarouselInterieur from "~/components/configurator/sections/cfg-carousel-interieur.vue";
import CfgCarouselPackages from "~/components/configurator/sections/cfg-carousel-packages.vue";
import CfgCarouselAssistance from "~/components/configurator/sections/cfg-carousel-assistance.vue";
import CfgCarouselAccessories from "~/components/configurator/sections/cfg-carousel-accessories.vue";
import CfgCarouselServices from "~/components/configurator/sections/cfg-carousel-services.vue";
import CfgOverview from '~/components/configurator/sections/cfg-overview.vue'


const labels = [
  'engine',
  'color',
  'rims',
  'interieur',
  'packages',
  'assistance',
  'accessories',
  'services',
  'overview'
] as const
type Label = typeof labels[number]

// Binding correct page of sidescroller to correct carousel
const componentMap: Record<Label, Component> = {
  engine: CfgCarouselEngine,
  color: CfgCarouselExteriorColors,
  rims: CfgCarouselRims,
  interieur: CfgCarouselInterieur,
  packages: CfgCarouselPackages,
  assistance: CfgCarouselAssistance,
  accessories: CfgCarouselAccessories,
  services: CfgCarouselServices,
  overview: CfgOverview,
}

type CarouselDef = Readonly<{ key: Label; component: Component }>
const carousels: readonly CarouselDef[] = labels.map(label => ({
  key: label,
  component: componentMap[label],
}))

// Index for scrolling and using the tab-slider
const props = defineProps<{ activeIndex?: number; modelId?: string }>()
const emit = defineEmits<{ (e: 'update:activeIndex', value: number): void }>()

const clamp = (n: number, min: number, max: number) => (n < min ? min : n > max ? max : n)
const maxIndex = computed(() => carousels.length - 1)

const syncedActiveIndex = computed({
  get: () => clamp(props.activeIndex ?? 0, 0, maxIndex.value),
  set: (v: number) => emit('update:activeIndex', clamp(v, 0, maxIndex.value)),
})

const activeCarousel = computed<CarouselDef>(() => carousels[syncedActiveIndex.value]!)


// Wheel scrolling behaviour
let wheelCooldown = false
const wheelCooldownMs = 350

function onWheel(e: WheelEvent) {
  e.preventDefault()
  if (wheelCooldown) return
  wheelCooldown = true
  if (e.deltaY > 0) {
    goNext()
  } else if (e.deltaY < 0) {
    goPrev()
  }
  setTimeout(() => {
    wheelCooldown = false
  }, wheelCooldownMs)
}

function goNext() {
  syncedActiveIndex.value = clamp(syncedActiveIndex.value + 1, 0, carousels.length - 1)
}

function goPrev() {
  syncedActiveIndex.value = clamp(syncedActiveIndex.value - 1, 0, carousels.length - 1)
}

const sidescroller = ref<HTMLElement | null>(null)

function focusScrollerSoon() {
  requestAnimationFrame(() => sidescroller.value?.focus())
}

onMounted(() => {
  focusScrollerSoon()
})
</script>

<style scoped>
:host, div[tabindex="0"] {
  overscroll-behavior: contain;
}
</style>