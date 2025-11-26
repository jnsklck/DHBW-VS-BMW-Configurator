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

// Exactly 7 items to match the 7 carousels in the sidescroller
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
  list: 'rounded-full bg-[var(--color-BMWgrey)]',
  trigger: [
    'rounded-full',
    'hover:bg-[var(--color-BMW)]/10',
  ].join(' '),
  label: [
    'data-[state=active]:!text-inverted'
  ].join(' '),
  indicator: 'rounded-full bg-[var(--color-BMW)]'
}
</script>
