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
            <span class="cfg-font-values"> {{ vehicleData.package }} </span>
          </div>

          <div class="lg:flex hidden gap-6 items-center">
            <!-- Divider -->
            <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-grey-400"/>

            <div class="lg:flex flex-nowrap hidden flex-col">
              <span class="cfg-font-info">Elektrische Reichweite (WLTP)</span>
              <span class="cfg-font-values">{{ vehicleData.range }}</span>
            </div>
            <div class="lg:flex flex-nowrap hidden flex-col">
              <span class="cfg-font-info">Energieverbrauch (WLTP)</span>
              <span class="cfg-font-values">{{ vehicleData.consumption }}</span>
            </div>
            <div class="lg:flex flex-nowrap hidden flex-col">
              <span class="cfg-font-info">Min. Ladedauer DC</span>
              <span class="cfg-font-values flex items-center gap-1">
            <UIcon class="w-4 h-4 items-center" name="i-lucide-clock"/> {{ vehicleData.chargingTime }} </span>
            </div>
            <!-- Divider -->
            <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-grey-400"/>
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
            <span class="cfg-font-values">{{ vehicleData.monthlyRate }}</span>
          </div>

          <!-- Divider -->
          <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-grey-400"/>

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

const vehicleData = ref({
  model: 'BMW iX3 50 xDrive',
  engineType: 'electric',
  package: 'M Sportpaket',
  range: '742 km',
  consumption: '16,5 kWh/100 km',
  chargingTime: '0:21 h',
  monthlyRate: '939,77 € pro Monat',
  totalPrice: '84.650 €'
})
</script>
