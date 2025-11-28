<template>
  <CfgCarouselShell :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Außenfarben">
    <template #item>
      <cfg-card
          :headline="selectedColorName" :price="selectedColorPriceDisplay"
          :selectable="false" button-text="Details anzeigen">
        <div>
          <div v-if="pending" class="text-sm text-gray-500">Lade Farben…</div>
          <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>

          <CfgCardBodyImageGrid
              v-else
              v-model:selected-id="selectedColorId"
              :items="colors"
              :persist-key="null"
              auto-select="none"
              id-field="colorId"
              image-base-path="/img/cfg-colors"
              image-file-field="color_image_filepath"
              is-standard-field="isStandard"
              name-field="colorName"
              price-display-field="priceDisplay"
          />
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyImageGrid from '~/components/configurator/bodies/cfg-card-body-imageGrid.vue'
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface Color {
  colorId: string
  colorName: string
  colorType?: string | null
  color_image_filepath?: string | null
  price?: number
  priceDisplay?: string
  isStandard?: boolean | null
}

const props = defineProps<{ modelId: string }>()

// Parent can bind via v-model:selectedColorId
const selectedColorId = defineModel<string | null>('selectedColorId', {default: null})

const {data, pending, error} = await useFetch<Color[]>(
    '/api/configurator/colorByModel',
    {
      params: {modelId: props.modelId},
      key: () => `colors:${props.modelId}`,
    }
)

const colors = computed(() => data.value ?? [])

// Global selection store
const sel = useConfiguratorSelection()

// Store-derived selected color id (single-select section)
const storeSelectedColorId = computed<string | null>(() => {
  const ids = sel.getSectionSelection(props.modelId, 'color')
  return ids.length ? ids[0] : null
})

// Currently selected color (object) and its name, derived from store selection to avoid races
const selectedColor = computed(() => colors.value.find(c => c.colorId === storeSelectedColorId.value) || null)
const selectedColorName = computed(() => selectedColor.value?.colorName ?? '')
const selectedColorPriceDisplay = computed(() => {
  const c = selectedColor.value
  if (!c) return ''
  return c.priceDisplay || (c.isStandard ? 'Serie' : '')
})

// Bridge: v-model → store (treat empty string as null; ignore transient clears)
watch(selectedColorId, (val) => {
  const cleaned: string | null = val === '' ? null : val
  const current: string | null = storeSelectedColorId.value
  if (cleaned == null && current != null) {
    if (selectedColorId.value !== current) selectedColorId.value = current
    return
  }
  if (current !== cleaned) sel.setSingleSelected(props.modelId, 'color', cleaned)
})

// Bridge: store → v-model (seed immediately on mount so grid shows persisted selection)
watch(storeSelectedColorId, (val) => {
  if ((selectedColorId.value ?? null) !== (val ?? null)) selectedColorId.value = val
}, {immediate: true})

// Default selection: choose standard color after mount to avoid SSR hydration issues
onMounted(() => {
  watch(colors, (arr) => {
    if (!arr || arr.length === 0) return
    const hasStore = !!(storeSelectedColorId.value && storeSelectedColorId.value !== '')
    const hasVm = !!(selectedColorId.value && selectedColorId.value !== '')
    if (hasStore || hasVm) return
    const std = arr.find(c => c.isStandard)
    if (std) sel.setSingleSelected(props.modelId, 'color', std.colorId)
  }, {immediate: true})
})

watch(colors, (arr) => {
  const entries = (arr || []).map(c => ({id: c.colorId, price: c.price}))
  sel.registerSectionPrices(props.modelId, 'color', entries)
}, {immediate: true})
</script>