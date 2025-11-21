<template>
  <div>
    <div class="grid grid-cols-5 gap-4">
      <template v-for="(img, idx) in normalized" :key="idx">
        <img v-if="img" :src="img" alt="" class="w-full aspect-square object-cover rounded-full">
        <div v-else class="w-full aspect-square rounded-full bg-gray-200"/>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = withDefaults(defineProps<{
  images: string[]
}>(), {
  images: () => []
})

const normalized = computed(() => {
  // Ensure we render exactly 10 cells (2 rows x 5). If fewer provided, pad with placeholders; if more, slice.
  const ten = props.images.slice(0, 10)
  const placeholders = Array(Math.max(0, 10 - ten.length)).fill('')
  return [...ten, ...placeholders]
})
</script>
