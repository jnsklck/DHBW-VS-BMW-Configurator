<template>
  <div
      ref="scrollerEl"
      class="h-full w-full relative bg-[var(--color-BMWgrey-light,theme(colors.gray.100))]"
      tabindex="0"
      @wheel.prevent="onWheel"
      @keydown.up.prevent="goPrev"
      @keydown.down.prevent="goNext"
  >
    <!-- Single active carousel viewport -->
    <div class="h-full w-full overflow-hidden flex items-center justify-center">
      <!-- Only render the active carousel -->
      <component :is="activeCarousel.component" :key="activeCarousel.key"/>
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

// Seven placeholder carousel components.
// Replace these with your actual carousel components when available.
const makeCarousel = (label: string) => {
  return {
    name: `CfgCarousel${label.replace(/\s+/g, '')}`,
    render() {
      return h(
          'div',
          {
            class: 'h-full w-full flex items-center justify-center bg-white shadow-inner'
          },
          [
            h('div', {class: 'text-center p-6'}, [
              h('div', {class: 'text-sm text-gray-500 mb-2'}, 'Carousel'),
              h('div', {class: 'text-2xl font-semibold'}, label)
            ])
          ]
      )
    }
  }
}

const labels = [
  'Antrieb',
  'Außenfarben',
  'Räder',
  'Interieurdesign',
  'Pakete',
  'Sonderausstattung',
  'Zubehör'
]

type CarouselDef = { key: string; component: Component }
const carousels = labels.map<CarouselDef>(label => ({key: label, component: makeCarousel(label)}))

// v-model:activeIndex support
const props = defineProps<{ activeIndex?: number }>()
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
const scrollerEl = ref<HTMLElement | null>(null)

function focusScrollerSoon() {
  requestAnimationFrame(() => scrollerEl.value?.focus())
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
  scrollerEl.value?.addEventListener('touchstart', onTouchStart, {passive: true})
  scrollerEl.value?.addEventListener('touchend', onTouchEnd, {passive: true})

  onBeforeUnmount(() => {
    scrollerEl.value?.removeEventListener('touchstart', onTouchStart)
    scrollerEl.value?.removeEventListener('touchend', onTouchEnd)
  })
})
</script>

<style scoped>
/* Ensure the sidescroller itself does not create a scrollbar */
:host, div[tabindex="0"] {
  overscroll-behavior: contain;
}
</style>