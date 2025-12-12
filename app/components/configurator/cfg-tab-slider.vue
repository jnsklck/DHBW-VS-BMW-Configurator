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

const items: TabsItem[] = [
  {label: 'Antrieb'},
  {label: 'Außenfarben'},
  {label: 'Felgen'},
  {label: 'Interieurdesign'},
  {label: 'Pakete'},
  {label: 'Fahrassistenz'},
  {label: 'Zubehör'},
  {label: 'Services'},
  {label: 'Übersicht'}
]

const props = defineProps<{ modelValue?: number }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: number): void }>()

const clamp = (n: number, min: number, max: number) => (n < min ? min : n > max ? max : n)
const maxIndex = computed(() => items.length - 1)

const innerIndex = computed({
  get: () => clamp(props.modelValue ?? 0, 0, maxIndex.value),
  set: (v: number) => emit('update:modelValue', clamp(v, 0, maxIndex.value)),
})

const tabUi = {
  list: 'rounded-full bg-[var(--color-BMWgrey)] p-1',
  trigger: [
    'rounded-full',
    'transition-colors',
    'hover:bg-[var(--color-BMW)]/10',
    'data-[state=active]:!bg-transparent',
    'text-inherit',
    'hover:!text-inherit',
    'data-[state=active]:!text-inherit'
  ].join(' '),
  label: [
    '!font-normal',
    'data-[state=active]:!font-normal',
    '!text-inherit'
  ].join(' '),
  indicator: 'hidden'
}
</script>
