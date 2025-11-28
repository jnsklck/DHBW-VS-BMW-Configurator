<template>
  <CfgCarouselShell :item-basis-class="'basis-[80%]'" :items="engines" headline="Antrieb">
    <template #item="{ item }">
      <cfg-card
          :checked="storeSelectedEngineId === item.engineId"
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

// Expose selected engine id so parent can also bind via v-model:selectedEngineId
const selectedEngineId = defineModel<string | null>('selectedEngineId', {default: null})

// Central selection store
const sel = useConfiguratorSelection()

// Reactive view of the globally stored engine id for this model
const storeSelectedEngineId = computed<string | null>(() => sel.selectedEngineId.value[props.modelId] ?? null)


// Stores selected engine when changed by user
function onCardChecked(engineId: string, isChecked: boolean) {
  if (isChecked) {
    const eng: EngineData | null = (engines.value.find(e => e.engineId === engineId) as EngineData) || null
    sel.setSelectedEngine(props.modelId, eng)
    // keep external v-model (if any) in sync
    selectedEngineId.value = engineId
  } else {
    // Determine current effective selected id (ignore empty strings)
    const effectiveSelectedId = (storeSelectedEngineId.value && storeSelectedEngineId.value !== ''
        ? storeSelectedEngineId.value
        : (selectedEngineId.value && selectedEngineId.value !== '' ? selectedEngineId.value : null))
    if (effectiveSelectedId === engineId) {
      sel.setSelectedEngine(props.modelId, null)
      selectedEngineId.value = null
    }
  }
}

// Bridge: whenever the component v-model changes, update the global store
watch(selectedEngineId, (val) => {
  // Treat empty string as null
  const cleanedVal: string | null = (val === '' ? null : val)
  const storeVal: string | null = sel.selectedEngineId.value[props.modelId] ?? null

  // If parent/component emits a transient "no selection" (null or ''),
  // but the store already has a valid selection, ignore the clear event
  // and push the store value back to keep the default selection.
  if (cleanedVal == null && storeVal != null) {
    if (selectedEngineId.value !== storeVal) {
      selectedEngineId.value = storeVal
    }
    return
  }

  // Otherwise, propagate differences to the store
  if (storeVal !== cleanedVal) {
    const eng: EngineData | null = (engines.value.find(e => e.engineId === cleanedVal) as EngineData) || null
    sel.setSelectedEngine(props.modelId, eng)
  }
})

// Bridge: whenever the global store changes (from elsewhere), update the component v-model
watch(storeSelectedEngineId, (val) => {
  if ((selectedEngineId.value ?? null) !== (val ?? null)) {
    selectedEngineId.value = val
  }
})

// Initial selection: select the standard engine if nothing selected yet
// Run this only after mount to avoid SSR/client hydration mismatches and flicker
onMounted(() => {
  watch(engines, (arr) => {
    if (!arr || arr.length === 0) return
    // If a selection already exists globally or via parent v-model, do nothing
    // Treat empty string as "no selection"
    const hasStoreSelection = !!(storeSelectedEngineId.value && storeSelectedEngineId.value !== '')
    const hasVmSelection = !!(selectedEngineId.value && selectedEngineId.value !== '')
    if (hasStoreSelection || hasVmSelection) return

    const std = arr.find(e => e.isStandard)
    if (std) {
      sel.setSelectedEngine(props.modelId, std as unknown as EngineData)
      selectedEngineId.value = std.engineId
    }
  }, {immediate: true})
})

// Register engine prices for total price calculation
watch(engines, (arr) => {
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
  if (i.electricRangeKm !== null) return 'Elektrische Reichweite (WLTP)'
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
