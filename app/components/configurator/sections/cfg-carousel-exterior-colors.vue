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
              :images="imageList"
              :labels="labelList"
              :selected-index="selectedIndex"
              @select="onGridSelect"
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

interface Color {
  colorId: string
  colorName: string
  colorType?: string | null
  color_image_filepath?: string | null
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

// Derived lists for the image grid body
const imageList = computed(() => colors.value.map(c => imageUrl(c)))
const labelList = computed(() => colors.value.map(c => `${c.colorName} ${c.priceDisplay || (c.isStandard ? 'Serie' : '')}`.trim()))
const selectedIndex = computed(() => colors.value.findIndex(c => c.colorId === selectedColorId.value))

// Persist selection across remounts, like engine does
const selectedColorState = useState<string | null>(
    `cfg:selectedColor:${props.modelId}`,
    () => null,
)
const defaultInitDone = useState<boolean>(
    `cfg:colorInit:${props.modelId}`,
    () => false,
)

// If model is empty but we have a persisted selection, sync it in
watchEffect(() => {
  if (selectedColorId.value == null && selectedColorState.value != null) {
    selectedColorId.value = selectedColorState.value
  }
})

// Always persist changes
watch(selectedColorId, (val) => {
  selectedColorState.value = val
})

// Initialize default selection once when data arrives
watch(colors, (arr) => {
  if (!arr || arr.length === 0) return
  if (defaultInitDone.value) return

  if (selectedColorId.value != null) {
    defaultInitDone.value = true
    selectedColorState.value = selectedColorId.value
    return
  }

  const std = arr.find(c => c.isStandard)
  const pick = std || arr[0]
  if (pick) {
    selectedColorId.value = pick.colorId
    selectedColorState.value = pick.colorId
  }
  defaultInitDone.value = true
}, {immediate: true})

function onGridSelect(index: number) {
  const c = colors.value[index]
  if (c) selectedColorId.value = c.colorId
}

function imageUrl(c: Color) {
  const p = c.color_image_filepath?.toString().trim() || ''
  if (!p) return ''
  // If the path already looks absolute (starts with / or http), use it as-is; otherwise prefix our public path
  if (p.startsWith('/') || p.startsWith('http://') || p.startsWith('https://')) return p
  return `/img/cfg-colors/${p}`
}
</script>