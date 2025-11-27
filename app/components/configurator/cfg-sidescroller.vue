<template>
  <div
      ref="sidescroller"
      class="h-full w-full relative bg-BMWgrey"
      tabindex="0"
      @wheel.prevent="onWheel"
      @keydown.up.prevent="goPrev"
      @keydown.down.prevent="goNext"
  >
    <!-- Single active carousel viewport -->
    <div class="h-full w-full overflow-hidden flex p-11 justify-center">
      <!-- Only render the active carousel; pass model identification down -->
      <component :is="activeCarousel.component" :key="activeCarousel.key" :model-id="props.modelId"/>
    </div>

    <!-- Optional index indicator (small dots) -->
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
import {computed, h, onBeforeUnmount, onMounted, ref} from 'vue'
import CfgCarousel from '~/components/configurator/cfg-carousel.vue'
import CfgCarouselEngine from '~/components/configurator/sections/cfg-carousel-engine.vue'
import CfgCarouselExteriorColors from '~/components/configurator/sections/cfg-carousel-exterior-colors.vue'
import CfgCarouselRims from '~/components/configurator/sections/cfg-carousel-rims.vue'
import CfgCarouselInterieur from "~/components/configurator/sections/cfg-carousel-interieur.vue";
import CfgCarouselPackages from "~/components/configurator/sections/cfg-carousel-packages.vue";
import CfgCarouselAssistance from "~/components/configurator/sections/cfg-carousel-assistance.vue";
import CfgCarouselAccessories from "~/components/configurator/sections/cfg-carousel-accessories.vue";
import CfgCarouselServices from "~/components/configurator/sections/cfg-carousel-services.vue";
import CfgOverview from '~/components/configurator/sections/cfg-overview.vue'

// For each section label, create a wrapper component that renders our cfg-carousel.
// We pass the "modelId" prop through so the carousel knows which model it's configuring
// and can perform model-specific API requests internally.
function normalizeLabel(label: string) {
  return label
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
}

const makeCarousel = (label: string) => {
  return {
    name: `CfgCarouselWrap${label}`,
    props: {
      modelId: {type: String, default: ''},
    },
    render(this: { modelId: string }) {
      const key = normalizeLabel(label)
      // Map normalized section key to a concrete component
      const componentMap: Record<string, Component> = {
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
      const Target: Component = componentMap[key] || CfgCarousel

      // Props differ: section components fetch on their own; generic carousel still uses sectionLabel
      const baseProps: Record<string, unknown> = {modelId: this.modelId}
      const genericProps: Record<string, unknown> = {
        ...baseProps,
        sectionLabel: label,
        headline: label,
        count: 5,
        buttonText: 'Auswählen',
        buttonLink: '#',
      }

      return h(
          Target,
          Target === CfgCarousel ? genericProps : baseProps,
          Target === CfgCarousel
              ? {
                default: () => h('div', {class: 'p-4 text-center'}, [
                  h('div', {class: 'text-sm text-gray-500 mb-1'}, label),
                  h('div', {class: 'text-xs text-gray-400'}, `Model: ${this.modelId || '—'}`),
                ]),
              }
              : undefined,
      )
    },
  }
}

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
]

type CarouselDef = { key: string; component: Component }
const carousels = labels.map<CarouselDef>(label => ({key: label, component: makeCarousel(label)}))

// v-model:activeIndex support + model identification to pass into carousels
const props = defineProps<{ activeIndex?: number; modelId?: string }>()
const emit = defineEmits<{ (e: 'update:activeIndex', value: number): void }>()

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val))
}

const syncedActiveIndex = computed<number>({
  get() {
    const v = typeof props.activeIndex === 'number' ? props.activeIndex : 0
    return clamp(v, 0, carousels.length - 1)
  },
  set(v: number) {
    emit('update:activeIndex', clamp(v, 0, carousels.length - 1))
  }
})

const activeCarousel = computed(() => carousels[syncedActiveIndex.value])

// Wheel handling with a short cooldown to prevent accidental multi-steps
let wheelCooldown = false
const wheelCooldownMs = 350

function onWheel(e: WheelEvent) {
  // Prevent page scroll and only switch once per cooldown interval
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

// Keyboard focus management to ensure the sidescroller captures arrow keys
const sidescroller = ref<HTMLElement | null>(null)

function focusScrollerSoon() {
  requestAnimationFrame(() => sidescroller.value?.focus())
}

onMounted(() => {
  focusScrollerSoon()
  // Basic touch support (vertical swipe)
  let touchStartY = 0
  const onTouchStart = (ev: TouchEvent) => {
    touchStartY = ev.touches[0]?.clientY ?? 0
  }
  const onTouchEnd = (ev: TouchEvent) => {
    const endY = ev.changedTouches[0]?.clientY ?? 0
    const delta = touchStartY - endY
    if (Math.abs(delta) < 30) return
    if (delta > 0) goNext()
    else goPrev()
  }
  sidescroller.value?.addEventListener('touchstart', onTouchStart, {passive: true})
  sidescroller.value?.addEventListener('touchend', onTouchEnd, {passive: true})

  onBeforeUnmount(() => {
    sidescroller.value?.removeEventListener('touchstart', onTouchStart)
    sidescroller.value?.removeEventListener('touchend', onTouchEnd)
  })
})
</script>

<style scoped>
/* Ensure the sidescroller itself does not create a scrollbar */
:host, div[tabindex="0"] {
  overscroll-behavior: contain;
}
</style>