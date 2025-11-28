<template>
  <div class="w-600 rounded-xl shadow-lg bg-white p-6">
    <div>
      <span class="title-font">Ihre Konfiguration</span>
      <p class="cfg-font-header"> BMW {{ engine?.engineName }}</p>
    </div>

    <div class="bg-BMWgrey rounded-xl px-3 py-2 mt-3 flex flex-col gap-2">
      <div class="flex flex-row gap-1 justify-between items-baseline">
        <span class="cfg-font-header">Basispreis:*</span>
        <span class="cfg-font-values">{{ enginePriceDisplay }}</span>
      </div>
      <div class="flex flex-row gap-1 justify-between items-baseline">
        <span class="cfg-font-header">Ausgewählte Optionen:*</span>
        <span class="cfg-font-values">{{ addonsPriceDisplay }}</span>
      </div>
      <div aria-hidden="true" class="lg:block hidden max-w-[540px] w-full h-px bg-gray-400"/>
      <div class="flex flexrow gap-1 justify-between items-baseline">
        <span class="cfg-font-header">Gesamtpreis:*</span>
        <span class="cfg-font-values">{{ totalPriceDisplay }}</span>
      </div>
      <div>
        <span class="cfg-font-info">* inkl. 19% MwSt.</span>
      </div>
    </div>
    <div class="bg-BMWgrey rounded-xl px-3 py-2 mt-3 flex flex-col gap-2">
      <div class="flex flex-row gap-1 justify-between items-baseline">
        <span class="cfg-font-header">Leasingrate:* **</span>
        <span class="cfg-font-values">{{ monthlyRateDisplay }}</span>
      </div>
      <span class="cfg-font-info">* inkl. 19% MwSt.</span>
      <span class="cfg-font-info">** bei 36 monatlichen Leasingraten</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

const route = useRoute()
const modelId = computed(() => (route.query.model as string) || '')

const sel = useConfiguratorSelection()
const engine = computed(() => sel.getSelectedEngine(modelId.value))

const totalPriceNumeric = computed(() => sel.getTotalPriceNumeric(modelId.value))
const totalPriceDisplay = computed(() => sel.getTotalPriceDisplay(modelId.value))

const enginePriceNumeric = engine.value!.price
const enginePriceDisplay = computed(() => sel.formatCurrencyEUR(enginePriceNumeric!))

const addonsPriceNumeric = totalPriceNumeric.value - enginePriceNumeric!
const addonsPriceDisplay = computed(() => sel.formatCurrencyEUR(addonsPriceNumeric!))

const monthlyRateDisplay = computed(() => sel.getLeasingRateDisplay(modelId.value, 36))

</script>