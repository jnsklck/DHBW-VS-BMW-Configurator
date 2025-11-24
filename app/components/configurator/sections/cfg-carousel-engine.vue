<template>
  <CfgCarouselShell :item-basis-class="'basis-[80%]'" :items="engines" headline="Antrieb">
    <template #item="{ item }">
      <cfg-card :headline="item.engineName ?? '—'" :price="item.priceDisplay || ''" button-text="Auswählen">
        <CfgCardBodyTextRows
            :center-value="formatTopSpeed(item.topSpeedKph)"
            :icon-name="iconNameFor(item)"
            :left-value="formatPower(item.powerKw)"

            :main-label="mainLabel(item)"

            :main-value="formatRange(item.electricRangeKm)"

            :right-value="formatTimeTo100(item.timeTo100kph)"
        />
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <div v-if="pending" class="text-sm text-gray-500">Lade Antriebe…</div>
  <div v-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyTextRows from '~/components/configurator/bodies/cfg-card-body-textRows.vue'

interface Engine {
  engineId: string
  modelId: string
  engineName: string | null
  fuelType?: string
  isElectric?: boolean | null
  isHybrid?: boolean | null
  powerKw?: number
  topSpeedKph?: number
  timeTo100kph?: number | string | null
  electricRangeKm?: number
  priceDisplay?: string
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

function formatTimeTo100(val?: number | string | null) {
  if (val === undefined || val === null) return '—'
  const n = typeof val === 'string' ? parseFloat(val) : val
  if (Number.isNaN(n)) return '—'
  return `${n.toFixed(1).replace('.', ',')} s`
}

function mainLabel(i: Engine) {
  if (i.electricRangeKm !== undefined && i.electricRangeKm !== null) return 'Elektrische Reichweite'
  return i.fuelType || ''
}

function iconNameFor(i: Engine) {
  if (i.isElectric || i.isHybrid) return 'i-lucide-battery-charging'
  return 'i-lucide-gauge'
}
</script>

<style scoped>
</style>
