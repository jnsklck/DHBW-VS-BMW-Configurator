<template>
  <UTabs
      :content="false"
      :items="items"
      :ui="tabUi"
      class="w-[1500px]"
  />
</template>

<script lang="ts" setup>
import type {TabsItem} from '@nuxt/ui'

const items: TabsItem[] = [
  {
    label: 'Antrieb',
  },
  {
    label: 'Modellvarianten',
  },
  {
    label: 'Außenfarben',
  },
  {
    label: 'Interieurdesign',
  },
  {
    label: 'Pakete',
  },
  {
    label: 'Sonderausstattung',
  },
  {
    label: 'Zubehör',
  },
  {
    label: 'Services',
  },
  {
    label: 'Fertig',
  }
]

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
