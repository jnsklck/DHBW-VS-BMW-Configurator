<template>
  <CfgCarouselShell :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Felgen">
    <template #item>
      <cfg-card
          :headline="selectedRimName ? selectedRimName : 'Felge'" :price="selectedRimsPriceDisplay"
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

import CfgCard from "~/components/configurator/cfg-card.vue";
import CfgCardBodyImageGrid from "~/components/configurator/bodies/cfg-card-body-imageGrid.vue";
import CfgCarouselShell from "~/components/configurator/cfg-carousel-shell.vue";

interface Rim {
  rimId: string
  rimName: string
  rimDiameter: string
  rim_image_filepath?: string | null
  priceDisplay?: string
  isStandard?: boolean
}

const props = defineProps<{ modelId: string }>()

// Parent can bind via v-model:selectedRimId
const selectedRimId = defineModel<string | null>('selectedRimId', {default: null})

const {data, pending, error} = await useFetch<Rim[]>(
    '/api/configurator/rimsByModel',
    {
      params: {modelId: props.modelId},
      key: () => `rims:${props.modelId}`,
    }
)

const objects = computed(() => data.value ?? [])

// Currently selected rim (object) and its name, derived from selectedRimId
const selectedRim = computed(() => objects.value.find(o => o.rimId === selectedRimId.value) || null)
const selectedRimName = computed(() => selectedRim.value?.rimName ?? '')
const selectedRimsPriceDisplay = computed(() => {
  const o = selectedRim.value
  if (!o) return ''
  return o.priceDisplay || (o.isStandard ? 'Serie' : '')
})

// Derived lists for the image grid body
const imageList = computed(() => objects.value.map(o => imageUrl(o)))
const labelList = computed(() => objects.value.map(o => `${o.rimName} ${o.priceDisplay || (o.isStandard ? 'Serie' : '')}`.trim()))
const selectedIndex = computed(() => objects.value.findIndex(o => o.rimId === selectedRimId.value))

// Persist selection across remounts, like engine does
const selectedRimState = useState<string | null>(
    `cfg:selectedRim:${props.modelId}`,
    () => null,
)
const defaultInitDone = useState<boolean>(
    `cfg:rimInit:${props.modelId}`,
    () => false,
)

// If model is empty but we have a persisted selection, sync it in
watchEffect(() => {
  if (selectedRimId.value == null && selectedRimState.value != null) {
    selectedRimId.value = selectedRimState.value
  }
})

// Always persist changes
watch(selectedRimId, (val) => {
  selectedRimState.value = val
})

// Initialize default selection once when data arrives
watch(objects, (arr) => {
  if (!arr || arr.length === 0) return
  if (defaultInitDone.value) return

  if (selectedRimId.value != null) {
    defaultInitDone.value = true
    selectedRimState.value = selectedRimId.value
    return
  }

  const std = arr.find(o => o.isStandard)
  const pick = std || arr[0]
  if (pick) {
    selectedRimId.value = pick.rimId
    selectedRimState.value = pick.rimId
  }
  defaultInitDone.value = true
}, {immediate: true})

function onGridSelect(index: number) {
  const o = objects.value[index]
  if (o) selectedRimId.value = o.rimId
}

function imageUrl(o: Rim) {
  const a = (o.rimId + '.webp') || ''
  if (!a) return ''
  return `/img/cfg-wheel-rims/${a}`
}
</script>

<style scoped></style>