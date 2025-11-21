<template>
  <div class="flex flex-col gap-2">
    <div class="bg-BMWgrey rounded-xl px-3 py-2">
      <div class="text-right flex flex-row items-center justify-between">
        <UIcon class="w-12 h-12" name="i-lucide-battery-charging"/>
        <div class="flex flex-col gap-1">
          <span class="cfg-font-header text-right">{{ texts[0] }}</span>
          <span class="cfg-font-info">{{ texts[1] }}</span>
        </div>
      </div>
    </div>
    <div>
      <span class="text-sm text-gray-500">{{ texts[2] }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  texts: [string, string, string] | string[]
}>(), {
  texts: () => ['', '']
})
</script>
