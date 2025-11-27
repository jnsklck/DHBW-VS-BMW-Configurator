<template>
  <div class="w-600 rounded-xl shadow-lg bg-white p-6">
    <div>
      <span class="title-font">Ihre Konfiguration</span>
      <p class="cfg-font-header"> BMW {{ engine?.engineName }}</p>
    </div>

    <div class="space-y-2">
      <h4 class="cfg-font-values">Antrieb</h4>
      <div class="text-sm text-gray-700">
        <div>Motor: {{ engine?.engineName ?? '—' }}</div>
        <div>Typ: {{ engine?.fuelType ?? '—' }}</div>
        <div>0–100 km/h: {{ engine?.timeTo100kph ?? '—' }}</div>
        <div>Reichweite (elektr.): {{ engine?.electricRangeKm ?? '—' }}</div>
        <div>Preis: {{ engine?.priceDisplay ?? '—' }}</div>
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="cfg-font-values">Weitere Sektionen</h4>
      <div v-if="Object.keys(sections).length === 0" class="text-sm text-gray-500">Noch keine Auswahl getroffen.</div>
      <ul v-else class="list-disc pl-4 text-sm">
        <li v-for="(set, key) in sections" :key="key">
          <span class="font-medium">{{ key }}:</span>
          <span>{{ listIds(key) || '—' }}</span>
        </li>
      </ul>
    </div>
  </div>

</template>

<script lang="ts" setup>
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

const route = useRoute()
const modelId = computed(() => (route.query.model as string) || '')

const sel = useConfiguratorSelection()
const engine = computed(() => sel.getSelectedEngine(modelId.value))
const sections = computed(() => sel.selections.value[modelId.value] || {})

function listIds(sectionKey: string) {
  return sel.getSectionSelection(modelId.value, sectionKey).join(', ')
}
</script>