<template>
  <UHeader class="py-2 bg-white">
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

        <div class="flex flex-col gap-1">
          <span class="cfg-font-header-alt text-gray-900"> {{ vehicleData.model }} </span>
          <span class="text-sm font-semibold text-color-BMWblack"> {{ vehicleData.package }} </span>
        </div>

        <div class="hidden lg:flex items-center gap-6 text-sm">
          <!-- Divider -->
          <div aria-hidden="true" class="hidden lg:block h-6 w-px bg-gray-200"/>

          <div class="flex flex-col gap-1">
            <span class="text-gray-700">Elektrische Reichweite (WLTP)</span>
            <span class="font-semibold text-gray-900">{{ vehicleData.range }}</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-gray-700">Energieverbrauch (WLTP)</span>
            <span class="font-semibold text-gray-900">{{ vehicleData.consumption }}</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-gray-700">Min. Ladedauer DC</span>
            <span class="font-semibold text-gray-900 flex items-center gap-1">
            <UIcon class="w-4 h-4" name="i-lucide-clock"/> {{ vehicleData.chargingTime }} </span>
          </div>
          <!-- Divider -->
          <div aria-hidden="true" class="hidden lg:block h-6 w-px bg-gray-200"/>
          <div>
            <NuxtLink
                class="hidden lg:flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900"
                to="/technical-data"
            >
              <UIcon class="w-4 h-4" name="i-lucide-chevron-right"/>
              <span>Technische Daten</span>
            </NuxtLink>

            <NuxtLink
                class="hidden lg:flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900"
                to="/series-equipment"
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

      <!-- Divider -->
      <div aria-hidden="true" class="hidden lg:block h-6 w-px bg-gray-200"/>

      <!-- Pricing Info -->
      <div class="hidden lg:flex flex-col items-end text-sm gap-1">
        <div class="flex items-center gap-1">
          <UIcon class="w-4 h-4 text-gray-600" name="i-lucide-calculator"/>
          <span class="text-gray-600">Meine Rate berechnen</span>
          <UTooltip text="Informationen zur Ratenberechnung">
            <UButton
                color="neutral"
                icon="i-lucide-info"
                size="xs"
                variant="ghost"
            />
          </UTooltip>
        </div>
        <span class="font-semibold text-gray-900">{{ vehicleData.monthlyRate }}</span>
      </div>

      <!-- Divider -->
      <div aria-hidden="true" class="hidden lg:block h-6 w-px bg-gray-200"/>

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
