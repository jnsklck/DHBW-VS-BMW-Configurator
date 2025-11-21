<template>
  <div class="flex flex-col gap-4">
    <div class="bg-BMWgrey rounded-xl px-3 py-2">
      <div class="text-right flex flex-row items-center justify-between">
        <UIcon class="w-12 h-12" name="i-lucide-battery-charging"/>
        <div class="flex flex-col gap-1">
          <span class="cfg-font-header text-right">{{ texts[0] }}</span>
          <span class="cfg-font-info">{{ texts[1] }}</span>
        </div>
      </div>
    </div>
    <div class="flex flex-row items-center justify-between">
      <div class="flex flex-col gap-0 items-center justify-center">
        <span class="cfg-font-info">345 kW (469 PS)</span>
        <span class="cfg-font-info">Max. Leistung</span>
      </div>
      <!-- Divider -->
      <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-BMWblack"/>
      <div class="flex flex-col gap-0 items-center justify-center">
        <span class="cfg-font-info">210 km/h</span>
        <span class="cfg-font-info">Höchstgeschwindigkeit</span>
      </div>
      <!-- Divider -->
      <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-BMWblack"/>
      <div class="flex flex-col gap-0 items-center justify-center">
        <span class="cfg-font-info">4,9 s</span>
        <span class="cfg-font-info">0-100 km/h</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  texts: [string, string, string, string, string] | string[]
}>(), {
  texts: () => ['', '']
})
</script>
