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
            <span class="cfg-font-values"> {{ vehicleData.power }} </span>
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
            <span class="cfg-font-values">{{ calculateMonthlyRate(totalPriceNumeric) }}</span>
          </div>

          <!-- Divider -->
          <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>

          <!-- Total Price -->
          <div class="lg:flex flex-nowrap hidden flex-col">
            <span class="cfg-font-info">Gesamtpreis</span>
            <span class="cfg-font-values">{{ totalPriceDisplay }}</span>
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

const sel = useConfiguratorSelection()
const selectedEngine = computed(() => sel.getSelectedEngine(modelId.value))

const vehicleData = computed(() => ({
  model: selectedEngine.value?.engineName ? 'BMW ' + selectedEngine.value?.engineName : "-",
  power: selectedEngine.value?.powerKw ? selectedEngine.value?.powerKw + " kW" : "-",
  timeTo100: selectedEngine.value?.timeTo100kph ? selectedEngine.value?.timeTo100kph + " s" : "-",
  wltpConsumption: selectedEngine.value ? formatWltpConsumption(!!selectedEngine.value.isElectric) : "-",
  totalPrice: '—'
}))

function formatWltpConsumption(isElectric: boolean) {
  return isElectric ? selectedEngine.value?.wltpConsumptionKwh + " kWh/100 km" : selectedEngine.value?.wltpConsumptionLiters + " l/100 km"
}

const totalPriceNumeric = computed(() => sel.getTotalPriceNumeric(modelId.value))
const totalPriceDisplay = computed(() => sel.getTotalPriceDisplay(modelId.value))

function formatCurrencyEUR(n: number) {
  const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
  return formatter.format(n)
}

function calculateMonthlyRate(totalPrice?: number | null) {
  if (typeof totalPrice === 'number' && Number.isFinite(totalPrice) && totalPrice > 0) {
    return formatCurrencyEUR(totalPrice / 36)
  }
  return '—'
}
</script>

