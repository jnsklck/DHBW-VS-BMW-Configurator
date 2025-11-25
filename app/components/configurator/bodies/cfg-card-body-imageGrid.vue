<template>
  <div>
    <div class="grid grid-cols-4 gap-4 place-items-center">
      <button
          v-for="(cell, idx) in cells"
          :key="idx"
          :aria-checked="selectedIndex === idx"
          :class="selectedIndex === idx
          ? 'border-secondary ring-3 ring-secondary'
          : 'border-none hover:ring-3 hover:ring-gray-400'"
          class="rounded-full border transition overflow-hidden relative w-18 h-18"
          role="radio"
          type="button"
          @click="onClick(idx)"
      >
        <img :alt="cell.alt" :src="cell.img" class="w-full aspect-square object-cover rounded-full" loading="lazy">
        <span class="sr-only">{{ cell.alt }}</span>
      </button>
    </div>
  </div>

</template>

<script lang="ts" setup>
interface Props {
  images: string[]
  labels?: string[]
  maxCells?: number
  selectedIndex?: number | null
}

const props = withDefaults(defineProps<Props>(), {
  images: () => [],
  labels: () => [],
  selectedIndex: null,
})

const emit = defineEmits<{ (e: 'select', index: number): void }>()

const cells = computed(() => {
  const n = props.maxCells ? Math.max(1, props.maxCells) : undefined
  const imgs = n ? props.images.slice(0, n) : props.images
  return imgs.map((img, idx) => ({
    img,
    alt: (props.labels?.[idx] ?? '').toString().trim(),
  }))
})

const selectedIndex = computed(() => props.selectedIndex ?? -1)

function onClick(idx: number) {
  const cell = cells.value[idx]
  if (!cell) return
  emit('select', idx)
}
</script>
