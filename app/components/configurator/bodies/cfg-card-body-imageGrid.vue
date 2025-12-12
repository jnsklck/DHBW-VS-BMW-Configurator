<template>
  <div>
    <div class="grid grid-cols-4 gap-4 place-items-center">
      <button
          v-for="(cell, idx) in cells"
          :key="cell.id || idx"
          :aria-checked="selectedIndex === idx"
          :class="selectedIndex === idx
          ? 'border-secondary ring-3 ring-secondary'
          : 'border-none hover:ring-3 hover:ring-gray-400'"
          class="rounded-full border transition overflow-hidden relative w-18 h-18"
          role="radio"
          type="button"
          :aria-label="cell.alt"
          @click="onClick(idx)"
      >
        <img :alt="cell.alt" :src="cell.img" class="w-full aspect-square object-cover rounded-full" loading="lazy">
      </button>
    </div>
  </div>

</template>

<script lang="ts" setup>

interface Props {
  items?: Record<string, unknown>[]
  idField?: string
  nameField?: string
  priceDisplayField?: string
  isStandardField?: string
  imageBasePath?: string
  imageFromId?: boolean
  imageField?: string
  // v-model for selection
  selectedId?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  idField: 'id',
  nameField: 'name',
  priceDisplayField: 'priceDisplay',
  isStandardField: 'isStandard',
  imageBasePath: '',
  imageFromId: true,
  imageField: 'image',
  selectedId: null,
})

const emit = defineEmits<{
  (e: 'select', index: number): void
  (e: 'update:selectedId', val: string | null): void
}>()

const cells = computed(() => {
  const arr = props.items ?? []
  return arr.map((it: Record<string, unknown>) => {
    const id = String(it?.[props.idField as string] ?? '')
    const name = String(it?.[props.nameField as string] ?? '')
    const price = String(it?.[props.priceDisplayField as string] ?? '')
    const isStd = Boolean(it?.[props.isStandardField as string])
    const alt = [name, price || (isStd ? 'Serie' : '')].filter(Boolean).join(' ').trim()
    const img = props.imageFromId
      ? `${props.imageBasePath}/${id}.webp`
      : String(it?.[props.imageField as string] ?? '')

    return { img, alt, id }
  })
})

// Selected index
const selectedIndex = computed(() => {
  if (!props.selectedId) return -1
  return cells.value.findIndex(c => c.id === props.selectedId)
})

function onClick(idx: number) {
  const cell = cells.value[idx]
  if (!cell) return
  const id = (cell as { id?: string }).id ?? null
  emit('update:selectedId', id)
  emit('select', idx)
}
</script>
