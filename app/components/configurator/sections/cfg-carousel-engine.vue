<template>
  <CfgCarouselShell :item-basis-class="'basis-[80%]'" :items="engines" headline="Antrieb">
    <template #item="{ item }">
      <cfg-card
          :checked="selectedEngineId === item.engineId"
          :headline="item.engineName ?? '—'"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onCardChecked(item.engineId, $event)"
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

  <div v-if="pending" class="text-sm text-grey-400">Lade Antriebe…</div>
  <div v-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyTextRows from '~/components/configurator/bodies/cfg-card-body-textRows.vue'
import {type EngineData, useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface Engine {
  engineId: string
  modelId: string
  engineName: string | null
  fuelType?: string
  isElectric?: boolean | null
  isHybrid?: boolean | null
  isStandard?: boolean | null
  powerKw?: number
  topSpeedKph?: number
  timeTo100kph?: number | string | null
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

// Expose selected engine id so parent can also bind via v-model:selectedEngineId
const selectedEngineId = defineModel<string | null>('selectedEngineId', {default: null})

// Persist selection and one-time init across remounts within the configurator view
const selectedEngineState = useState<string | null>(
    `cfg:selectedEngine:${props.modelId}`,
    () => null,
)
const defaultInitDone = useState<boolean>(
    `cfg:engineInit:${props.modelId}`,
    () => false,
)

// If selection is no longer present, load stored selection
watchEffect(() => {
  if (selectedEngineId.value == null && selectedEngineState.value != null) {
    selectedEngineId.value = selectedEngineState.value
    // Sync global store as well if we can resolve the engine object
    const eng: EngineData | null = (engines.value.find(e => e.engineId === selectedEngineState.value) as EngineData) || null
    const sel = useConfiguratorSelection()
    sel.setSelectedEngine(props.modelId, eng)
  }
})

// Stores selected engine when changed by user
function onCardChecked(engineId: string, isChecked: boolean) {
  if (isChecked) {
    selectedEngineId.value = engineId
    const eng: EngineData | null = (engines.value.find(e => e.engineId === engineId) as EngineData) || null
    const sel = useConfiguratorSelection()
    sel.setSelectedEngine(props.modelId, eng)
  } else if (selectedEngineId.value === engineId) {
    selectedEngineId.value = null
    const sel = useConfiguratorSelection()
    sel.setSelectedEngine(props.modelId, null)
  }
}

// Ensures selection is not lost when scrolling to another carousel
watch(selectedEngineId, (val) => {
  selectedEngineState.value = val
  const sel = useConfiguratorSelection()
  const eng: EngineData | null = (engines.value.find(e => e.engineId === val) as EngineData) || null
  sel.setSelectedEngine(props.modelId, eng)
})

// Select standard engine on initial site load
// This will not run again on future remounts of this section due to the persisted `defaultInitDone` flag.
watch(engines, (arr) => {
  if (!arr || arr.length === 0) return
  if (defaultInitDone.value) return

  // If a selection already exists (from parent v-model or persisted state), respect it and just mark init done
  if (selectedEngineId.value != null) {
    defaultInitDone.value = true
    // ensure state mirrors the existing selection
    selectedEngineState.value = selectedEngineId.value
    return
  }

  // Otherwise select the standard engine if available
  const std = arr.find(e => e.isStandard)
  if (std) {
    selectedEngineId.value = std.engineId
    selectedEngineState.value = std.engineId
    const sel = useConfiguratorSelection()
    sel.setSelectedEngine(props.modelId, std as unknown as EngineData)
  }
  defaultInitDone.value = true
}, {immediate: true})

// Register engine prices for total price calculation
watch(engines, (arr) => {
  const sel = useConfiguratorSelection()
  const entries = (arr || []).map(e => ({id: e.engineId, price: e.price}))
  sel.registerSectionPrices(props.modelId, 'engine', entries)
}, {immediate: true})

// Fallbacks for missing info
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

// Adjust text/icon based on fuel type
function setMainLabel(i: Engine) {
  if (i.electricRangeKm !== undefined && i.electricRangeKm !== null) return 'Elektrische Reichweite (WLTP)'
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
