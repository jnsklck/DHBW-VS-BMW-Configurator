<template>
  <UTabs :content="false" :items="items" class="w-[1500px]" color="primary"/>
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
</script>
