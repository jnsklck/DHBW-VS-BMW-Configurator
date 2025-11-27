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
              :persist-key="`cfg:selectedColor:${props.modelId}`"
              auto-select="standard-first"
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
// Currently selected color (object) and its name, derived from selectedColorId
const selectedColor = computed(() => colors.value.find(c => c.colorId === selectedColorId.value) || null)
const selectedColorName = computed(() => selectedColor.value?.colorName ?? '')
const selectedColorPriceDisplay = computed(() => {
  const c = selectedColor.value
  if (!c) return ''
  return c.priceDisplay || (c.isStandard ? 'Serie' : '')
})

// Register prices and sync selection into the global store for total calculation
const sel = useConfiguratorSelection()

watch(colors, (arr) => {
  const entries = (arr || []).map(c => ({id: c.colorId, price: c.price}))
  sel.registerSectionPrices(props.modelId, 'color', entries)
}, {immediate: true})

watch(selectedColorId, (val) => {
  sel.setSingleSelected(props.modelId, 'color', val)
}, {immediate: true})
</script>