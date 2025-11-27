<template>
  <div class="py-2 px-0">
    <UHeader
        :toggle="false"
        :ui="{ container: 'w-full max-w-none mx-0 px-0', root: 'border-b-0 !border-0 shadow-none ring-0' }">
      <!-- Left Section -->
      <template #left>
        <div class="flex gap-6">
          <NuxtLink class="flex items-center" to="/">
            <img
                alt="BMW Logo"
                class="h-12 w-12"
                src="/img/bmw-logo-grey.svg"
            >
          </NuxtLink>

          <div class="flex flex-nowrap flex-col gap-0 items-start justify-center ">
            <span class="cfg-font-header whitespace-nowrap"> {{ vehicleData.model }} </span>
            <span class="cfg-font-values"> Placeholder </span>
          </div>

          <div class="lg:flex hidden gap-6 items-center">
            <!-- Divider -->
            <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>

            <div class="lg:flex flex-nowrap hidden flex-col">
              <span class="cfg-font-info">Max. Leistung (WLTP)</span>
              <span class="cfg-font-values">{{ vehicleData.power }}</span>
            </div>
            <div class="lg:flex flex-nowrap hidden flex-col">
              <span class="cfg-font-info">0-100 km/h</span>
              <span class="cfg-font-values">{{ vehicleData.timeTo100 }}</span>
            </div>
            <div class="lg:flex flex-nowrap hidden flex-col">
              <span class="cfg-font-info">Verbrauch (WLTP)</span>
              <span class="cfg-font-values flex items-center gap-1">{{ vehicleData.wltpConsumption }}</span>
            </div>
            <!-- Divider -->
            <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>
            <div>
              <NuxtLink
                  class="lg:flex flex-nowrap hidden items-center cfg-font-info cfg-hoverable"
                  to=""
              >
                <UIcon class="w-4 h-4" name="i-lucide-chevron-right"/>
                <span>Technische Daten</span>
              </NuxtLink>

              <NuxtLink
                  class="lg:flex flex-nowrap hidden items-center cfg-font-info cfg-hoverable"
                  to=""
              >
                <UIcon class="w-4 h-4" name="i-lucide-chevron-right"/>
                <span>Serienausstattungen</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </template>

      <!-- Right Section -->
      <template #right>
        <div class="lg:flex hidden gap-6 items-center">
          <!-- Pricing Info -->
          <div class="lg:flex flex-nowrap hidden flex-col">
            <span class="cfg-font-info">Leasing-Rate berechnen</span>
            <span class="cfg-font-values">{{ calculateMonthlyRate(vehicleData.totalPrice) }}</span>
          </div>

          <!-- Divider -->
          <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>

          <!-- Total Price -->
          <div class="lg:flex flex-nowrap hidden flex-col">
            <span class="cfg-font-info">Gesamtpreis</span>
            <span class="cfg-font-values">{{ vehicleData.totalPrice }}</span>
          </div>

          <!-- Save Configuration Button -->
          <standard-button
              :button-link="''" :button-style="'bmw-default'"
              :button-text="'Konfiguration speichern'"/>
        </div>
      </template>
    </UHeader>
  </div>

</template>

<script lang="ts" setup>
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

const route = useRoute()
const modelId = computed(() => (route.query.model as string) || '')

const {getSelectedEngine} = useConfiguratorSelection()

const selectedEngine = computed(() => getSelectedEngine(modelId.value))

const vehicleData = computed(() => ({
  model: 'BMW',
  engineType: selectedEngine.value?.fuelType || '',
  power: formatPower(selectedEngine.value?.powerKw ?? null),
  range: formatRange(selectedEngine.value?.electricRangeKm),
  timeTo100: formatTimeTo100(selectedEngine.value?.timeTo100kph),
  wltpConsumption: formatWltpConsumption(
      selectedEngine.value?.isElectric ?? null,
      selectedEngine.value?.wltpConsumptionLiters ?? null,
      selectedEngine.value?.wltpConsumptionKwh ?? null,
  ),
  totalPrice: selectedEngine.value?.priceDisplay || '—'
}))

function formatPower(val?: number | null) {
  if (val === undefined || val === null) return '—'
  return `${val} kW`
}

function formatTimeTo100(val?: number | string | null) {
  if (val === undefined || val === null) return '—'
  const n = typeof val === 'string' ? parseFloat(val) : val
  if (Number.isNaN(n)) return '—'
  return `${n.toFixed(1).replace('.', ',')} s`
}

function formatRange(val?: number | null) {
  if (val === undefined || val === null) return '—'
  return `${val} km`
}

function formatNumberOneDecimal(val?: number | string | null) {
  if (val === undefined || val === null) return null
  const n = typeof val === 'string' ? parseFloat(val) : val
  if (typeof n !== 'number' || Number.isNaN(n)) return null
  return n.toFixed(1).replace('.', ',')
}

function formatWltpConsumption(isElectric?: boolean | null, liters?: number | string | null, kwh?: number | string | null) {
  if (isElectric) {
    const v = formatNumberOneDecimal(kwh)
    return v ? `${v} kWh/100 km` : '—'
  }
  const v = formatNumberOneDecimal(liters)
  return v ? `${v} l/100 km` : '—'
}

function calculateMonthlyRate(totalPrice: number) {
  if (totalPrice != null) {
    return totalPrice / 36
  } else {
    return '-'
  }
}
</script>

