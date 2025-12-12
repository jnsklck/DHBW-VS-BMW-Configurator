<template>
  <CfgCarouselShell v-if="!pending && !error" :item-basis-class="'basis-[80%]'" :items="engines" headline="Antrieb">
    <template #item="{ item }">
      <cfg-card
          :checked="isSelected(item.engineId)"
          :headline="item.engineName ?? '—'"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onToggle(item.engineId, $event)"
      >
        <CfgCardBodyTextRows
            :center-value="formatTopSpeed(item.topSpeedKph)"
            :icon-name="setIcon(item)"
            :left-value="formatPower(item.powerKw)"

            :main-label="setMainLabel(item)"
            :main-value="setMainValue(item)"
            :right-value="formatTimeTo100(item.timeTo100kph)"
        />
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <div v-if="pending" class="text-sm text-gray-400">Lade Antriebe…</div>
  <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyTextRows from '~/components/configurator/bodies/cfg-card-body-textRows.vue'
import {type EngineData, useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface Engine {
  engineId: string
  modelId: string
  engineName: string
  fuelType?: string
  isElectric?: boolean | null
  isHybrid?: boolean | null
  isStandard?: boolean
  powerKw?: number
  topSpeedKph?: number
  timeTo100kph?: number
  electricRangeKm?: number
  price?: number
  priceDisplay?: string
  co2EmissionsGKm: number
}

const props = defineProps<{ modelId: string }>()

const {data, pending, error} = await useFetch<Engine[]>(
    '/api/configurator/enginesByModel',
    {
      params: {modelId: props.modelId},
      key: () => `engines:${props.modelId}`,
    }
)

const engines = computed(() => data.value ?? [])

// Central selection store
const sel = useConfiguratorSelection()

function isSelected(id: string): boolean {
  return (sel.selectedEngineId.value[props.modelId] ?? null) === id
}

function onToggle(engineId: string, isChecked: boolean) {
  const current = sel.selectedEngineId.value[props.modelId] ?? null
  if (isChecked) {
    const eng: EngineData | null = (engines.value.find(e => e.engineId === engineId) as EngineData) || null
    sel.setSelectedEngine(props.modelId, eng)
  } else if (current === engineId) {
    sel.setSelectedEngine(props.modelId, null)
  }
}

watch(engines, (arr) => {
  if (!arr || arr.length === 0) return
  const hasSelection = !!(sel.selectedEngineId.value[props.modelId] ?? null)
  if (hasSelection) return
  const std = arr.find(e => e.isStandard)
  if (std) {
    sel.setSelectedEngine(props.modelId, std as unknown as EngineData)
  }
}, {immediate: true})

// Add to total price
watch(engines, (arr) => {
  const entries = (arr || []).map(e => ({id: e.engineId, price: e.price}))
  sel.registerSectionPrices(props.modelId, 'engine', entries)
}, {immediate: true})

// Formaters
function formatPower(val?: number | null) {
  if (val === undefined || val === null) return '—'
  return `${val} kW`
}

function formatTopSpeed(val?: number | null) {
  if (val === undefined || val === null) return '—'
  return `${val} km/h`
}

function formatRange(val?: number | null) {
  if (val === undefined || val === null) return '—'
  return `${val} km`
}

function formatCo2(val?: number | null) {
  return `${val} g/km`
}

function formatTimeTo100(val?: number | string | null) {
  if (val === undefined || val === null) return '—'
  const n = typeof val === 'string' ? parseFloat(val) : val
  if (Number.isNaN(n)) return '—'
  return `${n.toFixed(1).replace('.', ',')} s`
}

// Set main label and value based on engine type
function setMainLabel(i: Engine) {
  if (i.electricRangeKm != null) return 'Elektrische Reichweite (WLTP)'
  return i.fuelType || ''
}

function setMainValue(i: Engine) {
  if (i.isElectric || i.isHybrid) {
    return formatRange(i.electricRangeKm)
  } else {
    return formatCo2(i.co2EmissionsGKm)
  }
}

function setIcon(i: Engine) {
  if (i.isElectric || i.isHybrid) return 'i-lucide-battery-charging'
  return 'i-lucide-gauge'
}
</script>

<style scoped>
</style>
