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
  // Legacy, display-only mode (kept for backward compatibility)
  images: string[]
  labels?: string[]
  maxCells?: number
  selectedIndex?: number | null

  // New, data-driven mode (optional)
  items?: Record<string, unknown>[]
  idField?: string
  nameField?: string
  priceDisplayField?: string
  isStandardField?: string
  imageBasePath?: string
  imageFileField?: string
  imageFromId?: boolean
  // v-model for selection when using items mode
  selectedId?: string | null
  // Persist selection across remounts if provided
  persistKey?: string | null
  // Initial selection strategy when nothing selected
  autoSelect?: 'standard-first' | 'first' | 'none'
}

const props = withDefaults(defineProps<Props>(), {
  // legacy
  images: () => [],
  labels: () => [],
  selectedIndex: null,
  // items mode defaults
  items: () => [],
  idField: 'id',
  nameField: 'name',
  priceDisplayField: 'priceDisplay',
  isStandardField: 'isStandard',
  imageBasePath: '',
  imageFileField: '',
  imageFromId: true,
  selectedId: null,
  persistKey: null,
  autoSelect: 'standard-first',
})

const emit = defineEmits<{
  (e: 'select', index: number): void
  (e: 'update:selectedId', val: string | null): void
}>()

// Whether we are in data-driven items mode
const useItemsMode = computed(() => (props.items?.length ?? 0) > 0)

// Build cells depending on mode
const cells = computed(() => {
  if (useItemsMode.value) {
    const arr = props.items ?? []
    return arr.map((it: Record<string, unknown>) => {
      const id = (it?.[props.idField as string] as string | number | undefined ?? '').toString()
      // Build image URL
      let img = ''
      if (props.imageFileField && (it?.[props.imageFileField as string] as string | undefined)) {
        const fVal = it[props.imageFileField as string] as unknown
        const f = typeof fVal === 'string' ? fVal : String(fVal ?? '')
        const isAbsolute = f.startsWith('/') || f.startsWith('http://') || f.startsWith('https://')
        img = isAbsolute ? f : (props.imageBasePath ? `${props.imageBasePath}/${f}` : f)
      } else if (props.imageFromId && id) {
        const file = `${id}.webp`
        img = props.imageBasePath ? `${props.imageBasePath}/${file}` : file
      }
      const name = (it?.[props.nameField as string] as string | number | undefined ?? '').toString()
      const priceDisplay = (it?.[props.priceDisplayField as string] as string | number | undefined ?? '').toString()
      const isStd = !!(it?.[props.isStandardField as string] as unknown)
      const label = `${name} ${priceDisplay || (isStd ? 'Serie' : '')}`.trim()
      return {img, alt: label, id}
    })
  }

  // legacy images + labels mode
  const n = props.maxCells ? Math.max(1, props.maxCells) : undefined
  const imgs = n ? props.images.slice(0, n) : props.images
  return imgs.map((img, idx) => ({
    img,
    alt: (props.labels?.[idx] ?? '').toString().trim(),
  }))
})

// Selected index resolution
const selectedIndex = computed(() => {
  if (useItemsMode.value) {
    if (!props.selectedId) return -1
    const idx = cells.value.findIndex(c => (c as unknown as { id?: string }).id === props.selectedId)
    return idx
  }
  return props.selectedIndex ?? -1
})

// Optional persistence for items mode
const persistedSelected = computed(() => props.persistKey ? useState<string | null>(props.persistKey, () => null) : null)
const initDone = computed(() => props.persistKey ? useState<boolean>(`${props.persistKey}:init`, () => false) : null)

watchEffect(() => {
  if (!useItemsMode.value) return

  // Sync from persisted state into v-model if empty
  if (props.persistKey && persistedSelected.value && (props.selectedId == null) && (persistedSelected.value.value != null)) {
    emit('update:selectedId', persistedSelected.value.value)
  }
})

// Initialize default selection once when items arrive
watch(() => props.items, (arr) => {
  if (!useItemsMode.value) return
  const list = arr ?? []
  if (list.length === 0) return

  if (props.persistKey && initDone.value && initDone.value.value) return

  if (props.selectedId != null) {
    // persist current selection
    if (props.persistKey && persistedSelected.value) {
      persistedSelected.value.value = props.selectedId
      if (initDone.value) initDone.value.value = true
    }
    return
  }

  let pickId: string | null = null
  if (props.autoSelect === 'standard-first') {
    const std = list.find((it: Record<string, unknown>) => !!(it?.[props.isStandardField as string] as unknown))
    pickId = (std?.[props.idField as string] as string | null | undefined) ?? null
  }
  if (!pickId && props.autoSelect === 'first') {
    const first = list[0] as Record<string, unknown> | undefined
    pickId = (first?.[props.idField as string] as string | null | undefined) ?? null
  }

  if (pickId) {
    emit('update:selectedId', pickId)
    if (props.persistKey && persistedSelected.value) {
      persistedSelected.value.value = pickId
    }
  }

  if (props.persistKey && initDone.value) initDone.value.value = true
}, {immediate: true})

// Always persist changes when in items mode
watch(() => props.selectedId, (val) => {
  if (!useItemsMode.value) return
  if (props.persistKey && persistedSelected.value) {
    persistedSelected.value.value = val ?? null
  }
})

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
