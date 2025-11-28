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
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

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
  // Central store sync (activates when both are provided)
  modelId?: string | null
  sectionKey?: string | null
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
  modelId: null,
  sectionKey: null,
  persistKey: null,
  autoSelect: 'standard-first',
})

const emit = defineEmits<{
  (e: 'select', index: number): void
  (e: 'update:selectedId', val: string | null): void
}>()

// Whether we are in data-driven items mode
const useItemsMode = computed(() => (props.items?.length ?? 0) > 0)

// Whether store synchronization is active
const useStoreSync = computed(() => !!props.modelId && !!props.sectionKey)

// Central selection store (used only when useStoreSync)
const sel = useConfiguratorSelection()

// Build cells depending on mode
const cells = computed(() => {
  if (useItemsMode.value) {
    const arr = props.items ?? []
    return arr.map((it: Record<string, unknown>) => {
      const id = it?.[props.idField as string]
      const img = props.imageBasePath + '/' + id + '.webp'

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

// Optional persistence for items mode (client-only usage recommended)
const persistedSelected = computed(() => (useStoreSync.value ? null : (props.persistKey ? useState<string | null>(props.persistKey, () => null) : null)))
const initDone = computed(() => (useStoreSync.value ? null : (props.persistKey ? useState<boolean>(`${props.persistKey}:init`, () => false) : null)))

// Store-selected id view (single-select) when store sync active
const storeSelectedId = computed<string | null>(() => {
  if (!useStoreSync.value || !props.modelId || !props.sectionKey) return null
  const ids = sel.getSectionSelection(props.modelId, props.sectionKey)
  return ids.length ? ids[0] : null
})

// Client-only initialization to avoid SSR hydration mismatches
onMounted(() => {
  // When store sync is enabled, keep v-model and store in sync (client-only to avoid SSR hydration issues)
  if (useItemsMode.value && useStoreSync.value && props.modelId && props.sectionKey) {
    // Store -> v-model (seed immediately so the grid reflects persisted selection)
    watch(storeSelectedId, (val) => {
      const vm = (props.selectedId === '' ? null : props.selectedId)
      if ((vm ?? null) !== (val ?? null)) {
        emit('update:selectedId', val)
      }
    }, {immediate: true})

    // v-model -> store (ignore transient clears, treat '' as null)
    watch(() => props.selectedId, (val) => {
      const cleaned: string | null = (val === '' ? null : (val as string | null))
      const current: string | null = storeSelectedId.value
      if (cleaned == null && current != null) {
        // Prevent losing selection due to transient clears (e.g., hydration)
        if ((props.selectedId ?? null) !== current) emit('update:selectedId', current)
        return
      }
      if (current !== cleaned) {
        sel.setSingleSelected(props.modelId as string, props.sectionKey as string, cleaned)
      }
    })
  }

  // Seed from persisted state into v-model if empty
  if (useItemsMode.value && !useStoreSync.value && props.persistKey && persistedSelected.value) {
    const current = (props.selectedId === '' ? null : props.selectedId)
    const persisted = persistedSelected.value.value
    if (current == null && persisted != null) {
      emit('update:selectedId', persisted)
    }
  }

  // Initialize default selection once when items arrive (only if autoSelect is not 'none')
  watch(() => props.items, (arr) => {
    if (!useItemsMode.value) return
    const list = arr ?? []
    if (list.length === 0) return

    if (!useStoreSync.value && props.persistKey && initDone.value && initDone.value.value) return

    const hasVm = props.selectedId != null && props.selectedId !== ''
    if (hasVm) {
      // persist current selection
      if (!useStoreSync.value && props.persistKey && persistedSelected.value) {
        persistedSelected.value.value = props.selectedId as string | null
        if (initDone.value) initDone.value.value = true
      }
      return
    }

    if (props.autoSelect === 'none') {
      if (!useStoreSync.value && props.persistKey && initDone.value) initDone.value.value = true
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
      if (!useStoreSync.value && props.persistKey && persistedSelected.value) {
        persistedSelected.value.value = pickId
      }
    }

    if (!useStoreSync.value && props.persistKey && initDone.value) initDone.value.value = true
  }, {immediate: true})

  // Persist changes to selectedId (client-only)
  watch(() => props.selectedId, (val) => {
    if (!useItemsMode.value) return
    if (!useStoreSync.value && props.persistKey && persistedSelected.value) {
      const cleaned = (val === '' ? null : val)
      persistedSelected.value.value = cleaned ?? null
    }
  })
})

// (no-op on server) persistence handled inside onMounted above

function onClick(idx: number) {
  const cell = cells.value[idx]
  if (!cell) return
  if (useItemsMode.value) {
    // Update selectedId via v-model and still emit select for backwards-compat consumers
    const id = (cell as unknown as { id?: string }).id ?? null
    if (useStoreSync.value && props.modelId && props.sectionKey) {
      sel.setSingleSelected(props.modelId as string, props.sectionKey as string, id as string | null)
    }
    emit('update:selectedId', id)
  }
  emit('select', idx)
}
</script>
