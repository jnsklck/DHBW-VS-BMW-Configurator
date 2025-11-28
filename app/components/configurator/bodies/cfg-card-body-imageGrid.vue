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
  // Data-driven mode (kept minimal and stateless)
  items?: Record<string, unknown>[]
  idField?: string
  nameField?: string
  priceDisplayField?: string
  isStandardField?: string
  imageBasePath?: string
  imageFileField?: string
  imageFromId?: boolean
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
  imageFileField: '',
  imageFromId: true,
  selectedId: null,
})

const emit = defineEmits<{
  (e: 'select', index: number): void
  (e: 'update:selectedId', val: string | null): void
}>()

// Whether we are in data-driven items mode
const useItemsMode = computed(() => (props.items?.length ?? 0) > 0)

// Build cells depending on mode
const cells = computed(() => {
  const arr = props.items ?? []
  return arr.map((it: Record<string, any>) => {
    const id = it?.[props.idField as string]
    // Resolve image: prefer explicit file field, otherwise derive from id
    const base = (props.imageBasePath || '').replace(/\/$/, '')
    const fileFromField = props.imageFileField ? (it?.[props.imageFileField as string] as string | undefined) : undefined
    const img = fileFromField && fileFromField.length > 0
        ? fileFromField
        : (base ? `${base}/${id}.webp` : `${id}.webp`)

    // Resolve label parts
    const name = (it?.[props.nameField as string] as string | undefined) || ''
    const priceDisplay = (it?.[props.priceDisplayField as string] as string | undefined) || ''
    const isStd = !!(it?.[props.isStandardField as string] as unknown)
    const label = [
      name,
      priceDisplay || (isStd ? 'Serie' : ''),
    ].filter(Boolean).join(' ').trim()

    return {img, alt: label, id}
  })
})

// Selected index resolution
const selectedIndex = computed(() => {
  if (!useItemsMode.value) return -1
  if (!props.selectedId) return -1
  const idx = cells.value.findIndex(c => (c as unknown as { id?: string }).id === props.selectedId)
  return idx
})

// No store sync, no persistence, no auto-select: keep the grid stateless

// (no-op on server) persistence handled inside onMounted above

function onClick(idx: number) {
  const cell = cells.value[idx]
  if (!cell) return
  if (useItemsMode.value) {
    // Update selectedId via v-model and still emit select for backwards-compat consumers
    const id = (cell as unknown as { id?: string }).id ?? null
    emit('update:selectedId', id)
  }
  emit('select', idx)
}
</script>
