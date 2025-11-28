<template>
  <UTabs
      v-model="innerIndex"
      :content="false"
      :items="items"
      :ui="tabUi"
      class="w-full"
  />

</template>

<script lang="ts" setup>
import {computed} from 'vue'
import type {TabsItem} from '@nuxt/ui'

// Exactly 9 items to match the 9 carousels in the sidescroller
const items: TabsItem[] = [
  {label: 'Antrieb'},
  {label: 'Außenfarben'},
  {label: 'Räder'},
  {label: 'Interieurdesign'},
  {label: 'Pakete'},
  {label: 'Fahrassistenz'},
  {label: 'Zubehör'},
  {label: 'Services'},
  {label: 'Übersicht'}
]

const props = defineProps<{ modelValue?: number }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: number): void }>()

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val))
}

const innerIndex = computed<number>({
  get() {
    const v = typeof props.modelValue === 'number' ? props.modelValue : 0
    return clamp(v, 0, items.length - 1)
  },
  set(v: number) {
    emit('update:modelValue', clamp(v, 0, items.length - 1))
  }
})

const tabUi = {
  // pill-like container for the tabs
  list: 'rounded-full bg-[var(--color-BMWgrey)] p-1',
  // make the active tab clearly highlighted and keep hover subtle for others
  trigger: [
    'rounded-full',
    'transition-colors',
    'hover:bg-[var(--color-BMW)]/10',
    // active state
    'data-[state=active]:!bg-[var(--color-BMW)]',
    'data-[state=active]:!text-inverted',
  ].join(' '),
  label: [
    'data-[state=active]:!text-inverted',
    'data-[state=active]:font-semibold'
  ].join(' '),
  // keep an indicator for additional visual cue
  indicator: 'rounded-full bg-[var(--color-BMW)]'
}
</script>
