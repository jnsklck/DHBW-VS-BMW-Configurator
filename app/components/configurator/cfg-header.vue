<template>
  <div class="py-2">
    <UHeader>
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

          <div class="flex flex-col gap-0 items-start justify-center">
            <span class="cfg-font-header"> {{ vehicleData.model }} </span>
            <span class="cfg-font-values"> {{ vehicleData.package }} </span>
          </div>

          <div class="lg:flex hidden gap-6 items-center">
            <!-- Divider -->
            <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>

            <div class="lg:flex hidden flex-col gap-1">
              <span class="cfg-font-info">Elektrische Reichweite (WLTP)</span>
              <span class="cfg-font-values">{{ vehicleData.range }}</span>
            </div>
            <div class="lg:flex hidden flex-col gap-1">
              <span class="cfg-font-info">Energieverbrauch (WLTP)</span>
              <span class="cfg-font-values">{{ vehicleData.consumption }}</span>
            </div>
            <div class="lg:flex hidden flex-col gap-1">
              <span class="cfg-font-info">Min. Ladedauer DC</span>
              <span class="cfg-font-values flex items-center gap-1">
            <UIcon class="w-4 h-4" name="i-lucide-clock"/> {{ vehicleData.chargingTime }} </span>
            </div>
            <!-- Divider -->
            <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>
            <div>
              <NuxtLink
                  class="lg:flex hidden items-center gap-1 cfg-font-info cfg-hoverable"
                  to=""
              >
                <UIcon class="w-4 h-4" name="i-lucide-chevron-right"/>
                <span>Technische Daten</span>
              </NuxtLink>

              <NuxtLink
                  class="lg:flex hidden items-center gap-1 cfg-font-info cfg-hoverable"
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
        <div class="lg:flex hidden gap-6">
          <!-- Pricing Info -->
          <div class="lg:flex hidden flex-col items-end text-sm gap-1">
            <div class="flex items-center gap-1">
              <UIcon class="w-4 h-4 text-gray-600" name="i-lucide-calculator"/>
              <span class="text-gray-600">Leasing-Rate berechnen</span>
            </div>
            <span class="font-semibold text-gray-900">{{ vehicleData.monthlyRate }}</span>
          </div>

          <!-- Divider -->
          <div aria-hidden="true" class="lg:flex hidden h-6 w-px bg-gray-200"/>

          <!-- Total Price -->
          <div class="hidden lg:flex flex-col text-sm gap-1">
            <span class="text-gray-600">Gesamtpreis</span>
            <span class="font-semibold text-gray-900">{{ vehicleData.totalPrice }}</span>
          </div>

          <!-- Save Configuration Button -->
          <UButton
              color="primary"
              label="Konfiguration speichern"
              size="md"
          />

          <!-- Notifications -->
          <UButton
              aria-label="Benachrichtigungen"
              color="neutral"
              icon="i-lucide-bell"
              variant="ghost"
          />
        </div>
      </template>

      <!-- Mobile Menu Body -->
      <template #body>
        <div class="flex flex-col gap-6">
          <!-- Vehicle Stats (Mobile) -->
          <div class="flex flex-col gap-4">
            <h3 class="font-semibold text-gray-900">Fahrzeugdaten</h3>

            <div class="flex flex-col gap-1">
              <span class="text-sm text-gray-700">Elektrische Reichweite (WLTP)</span>
              <span class="font-semibold">{{ vehicleData.range }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <span class="text-sm text-gray-700">Energieverbrauch (WLTP)</span>
              <span class="font-semibold">{{ vehicleData.consumption }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <span class="text-sm text-gray-700">Min. Ladedauer DC</span>
              <span class="font-semibold flex items-center gap-1">
              <UIcon class="w-4 h-4" name="i-lucide-clock"/>
              {{ vehicleData.chargingTime }}
            </span>
            </div>
          </div>

          <!-- Navigation Links (Mobile) -->
          <div class="flex flex-col gap-4">
            <h3 class="font-semibold text-gray-900">Links</h3>

            <UButton
                block
                color="neutral"
                label="Technische Daten"
                to="/technical-data"
                trailing-icon="i-lucide-chevron-right"
                variant="soft"
            />

            <UButton
                block
                color="neutral"
                label="Serienausstattungen"
                to="/series-equipment"
                trailing-icon="i-lucide-chevron-right"
                variant="soft"
            />
          </div>

          <!-- Pricing (Mobile) -->
          <div class="flex flex-col gap-4">
            <h3 class="font-semibold text-gray-900">Preisübersicht</h3>

            <div class="flex flex-col gap-1">
            <span class="text-sm text-gray-700 flex items-center gap-1">
              <UIcon class="w-4 h-4" name="i-lucide-calculator"/>
              Meine Rate berechnen
            </span>
              <span class="font-semibold">{{ vehicleData.monthlyRate }}</span>
            </div>

            <div class="flex flex-col gap-1">
              <span class="text-sm text-gray-700">Gesamtpreis</span>
              <span class="font-semibold">{{ vehicleData.totalPrice }}</span>
            </div>
          </div>
        </div>
      </template>
    </UHeader>
  </div>
</template>

<script lang="ts" setup>
// Optional: Add reactive data or composables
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
