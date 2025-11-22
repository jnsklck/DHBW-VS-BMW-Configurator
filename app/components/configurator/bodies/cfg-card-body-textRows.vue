<template>
  <div class="flex flex-col gap-4">
    <div class="bg-BMWgrey rounded-xl px-3 py-2">
      <div class="text-right flex flex-row items-center justify-between">
        <UIcon :name="iconName" class="w-12 h-12"/>
        <div class="flex flex-col gap-1">
          <span class="cfg-font-header text-right">{{ mainValue }}</span>
          <span class="cfg-font-info">{{ mainLabel }}</span>
        </div>
      </div>
    </div>
    <div class="flex flex-row items-center justify-between">
      <div class="flex flex-col gap-0 items-center justify-center">
        <span class="cfg-font-info text-left">{{ leftValue }}</span>
        <span class="cfg-font-info text-left">{{ leftLabel }}</span>
      </div>
      <!-- Divider -->
      <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>
      <div class="flex flex-col gap-0 items-center justify-center">
        <span class="cfg-font-info">{{ centerValue }}</span>
        <span class="cfg-font-info">{{ centerLabel }}</span>
      </div>
      <!-- Divider -->
      <div aria-hidden="true" class="lg:block hidden h-6 w-px bg-gray-400"/>
      <div class="flex flex-col gap-0 items-center justify-center">
        <span class="cfg-font-info">{{ rightValue }}</span>
        <span class="cfg-font-info">{{ rightLabel }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  iconName?: string
  mainValue: string
  mainLabel: string

  leftValue: string
  leftLabel?: string

  centerValue: string
  centerLabel?: string

  rightValue: string
  rightLabel?: string
}>(), {
  iconName: 'i-lucide-battery-charging',

  leftLabel: 'Max. Leistung',

  centerLabel: 'Höchstgeschwindigkeit',

  rightLabel: '0-100 km/h'
})
</script>
