<template>
  <div class="w-600 rounded-xl shadow-lg bg-white p-6">
    <div>
      <span class="title-font">Ihre Konfiguration</span>
      <p class="cfg-font-header"> BMW {{ engine?.engineName }}</p>
    </div>

    <div class="bg-BMWgrey rounded-xl px-3 py-2 mt-3">
      <div class="flex flex-col gap-1">
        <span class="cfg-font-header">Gesamtpreis:</span>
        <span class="cfg-font-values">{{ totalPriceDisplay }}</span>
      </div>
    </div>

  </div>

</template>

<script lang="ts" setup>
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

const route = useRoute()
const modelId = computed(() => (route.query.model as string) || '')

const sel = useConfiguratorSelection()
const engine = computed(() => sel.getSelectedEngine(modelId.value))
const totalPriceDisplay = computed(() => sel.getTotalPriceDisplay(modelId.value))

</script>