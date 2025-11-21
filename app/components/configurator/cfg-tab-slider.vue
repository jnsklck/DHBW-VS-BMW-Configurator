<template>
  <div
      :style="{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }"
      aria-label="Configuration Tabs"
      class="relative grid items-center rounded-[9px] bg-BMWgrey p-0.5 select-none"
      role="tablist"
  >

    <div
        :style="{
        width: indicatorWidth,
        transform: `translateX(${selectedIndex * 100}%)`
      }"
        class="absolute inset-y-0 left-0 z-0 pointer-events-none transition-transform duration-200 ease-out flex items-center"
    >
      <div class="h-7 w-full rounded-[7px] border border-black/5 bg-BMW"/>
    </div>

    <button
        v-for="(tab, idx) in tabs"
        :key="tab.id"
        :aria-selected="selectedIndex === idx"
        :class="[
        'relative z-[1] flex h-7 items-center justify-center text-xs font-medium transition-colors duration-200 focus:outline-none',
        selectedIndex === idx ? 'text-white opacity-100' : 'opacity-60 hover:opacity-100'
      ]"
        :style="tabStyle"
        role="tab"
        type="button"
        @click="select(idx)"
    >
      {{ tab.label }}
    </button>
  </div>

</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'

type Tab = { id: string; label: string }

const tabs = ref<Tab[]>([
  {id: 'antriebe', label: 'Antriebe'},
  {id: 'modellvarianten', label: 'Modellvarianten'},
  {id: 'außenfarben', label: 'Außenfarben'},
  {id: 'räder', label: 'Räder'},
  {id: 'interieurdesign', label: 'Interieurdesign'},
  {id: 'pakete', label: 'Pakete'},
  {id: 'sonderausstattung', label: 'Sonderausstattung'},
  {id: 'zubehör', label: 'Zubehör'},
  {id: 'services', label: 'Services'},
  {id: 'fertig', label: 'Fertig'},
])

const selectedIndex = ref(0)

const indicatorWidth = computed(() => `${100 / tabs.value.length}%`)
const tabStyle = computed(() => ({flexBasis: indicatorWidth.value}))

function select(idx: number) {
  selectedIndex.value = idx
}
</script>

<style scoped></style>
