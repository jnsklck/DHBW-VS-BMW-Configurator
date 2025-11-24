<template>
  <CfgCarouselShell :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Außenfarben">
    <template #item>
      <cfg-card
          :headline="selectedColorName ? selectedColorName : 'Außenfarben'" :price="selectedColorPriceDisplay"
          :selectable="false" button-text="Details anzeigen">
        <div>
          <div v-if="pending" class="text-sm text-gray-500">Lade Farben…</div>
          <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>

          <div v-else class="grid grid-cols-2 sm:grid-cols-3 gap-3 place-items-center">
            <button
                v-for="c in colors"
                :key="c.colorId"
                :aria-checked="selectedColorId === c.colorId"
                :class="selectedColorId === c.colorId
                  ? 'border-secondary ring-2 ring-secondary'
                  : 'border-gray-200 hover:border-gray-300'"
                class="rounded-full border transition overflow-hidden relative w-20 h-20"
                role="radio"
                type="button"
                @click="onOptionClick(c.colorId)"
            >
              <img
                  :alt="c.colorName"
                  :src="imageUrl(c)"
                  :title="c.colorName"
                  class="w-full aspect-square object-cover rounded-full"
                  loading="lazy"
              >
              <span class="sr-only">
                {{ c.colorName }}
                {{ c.priceDisplay || (c.isStandard ? 'Serie' : '') }}
              </span>
            </button>
          </div>
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'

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

function onOptionClick(id: string) {
  selectedColorId.value = id
}

function imageUrl(c: Color) {
  const p = c.color_image_filepath?.toString().trim() || ''
  if (!p) return '/img/cfg-colors/placeholder.jpg'
  // If the path already looks absolute (starts with / or http), use it as-is; otherwise prefix our public path
  if (p.startsWith('/') || p.startsWith('http://') || p.startsWith('https://')) return p
  return `/img/cfg-colors/${p}`
}
</script>