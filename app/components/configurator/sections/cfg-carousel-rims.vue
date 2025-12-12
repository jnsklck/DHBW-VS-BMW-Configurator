<template>
  <CfgCarouselShell v-if="!pending && !error" :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Felgen">
    <template #item>
      <cfg-card
          :headline="selectedRimName ? selectedRimName : 'Felge'" :price="selectedRimsPriceDisplay"
          :selectable="false" button-text="Details anzeigen">
        <div>
          <CfgCardBodyImageGrid
              v-model:selected-id="selectedId"
              :items="objects"
              id-field="rimId"
              image-base-path="/img/cfg-wheel-rims"
              is-standard-field="isStandard"
              name-field="rimName"
              price-display-field="priceDisplay"
          />
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>
  <div v-if="pending" class="text-sm text-gray-500">Lade Felgen…</div>
  <div v-else-if="error" class="text-sm text-red-600">{{ error?.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>

import CfgCard from "~/components/configurator/cfg-card.vue";
import CfgCardBodyImageGrid from "~/components/configurator/bodies/cfg-card-body-imageGrid.vue";
import CfgCarouselShell from "~/components/configurator/cfg-carousel-shell.vue";
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface Rim {
  rimId: string
  rimName: string
  rimDiameter: string
  rim_image_filepath?: string | null
  price?: number
  priceDisplay?: string
  isStandard?: boolean
}

const props = defineProps<{ modelId: string }>()

const {data, pending, error} = await useFetch<Rim[]>(
    '/api/configurator/rimsByModel',
    {
      params: {modelId: props.modelId},
      key: () => `rims:${props.modelId}`,
    }
)

const objects = computed(() => data.value ?? [])

// Read and Write Selected from central store
const sel = useConfiguratorSelection()

const storeSelectedRimId = computed<string | null>(() => {
  const ids = sel.getSectionSelection(props.modelId, 'rims')
  return ids.length ? ids[0] : null
})

const selectedId = computed<string | null>({
  get: () => storeSelectedRimId.value,
  set: (val) => {
    const cleaned = val === '' ? null : val
    sel.setSingleSelected(props.modelId, 'rims', cleaned)
  }
})

const selectedRim = computed(() => objects.value.find(o => o.rimId === storeSelectedRimId.value) || null)
const selectedRimName = computed(() => selectedRim.value?.rimName ?? '')
const selectedRimsPriceDisplay = computed(() => {
  const o = selectedRim.value
  if (!o) return ''
  return o.priceDisplay || (o.isStandard ? 'Serie' : '')
})

// Default selection
watch(objects, (arr) => {
  if (!arr || arr.length === 0) return
  const hasStore = !!(storeSelectedRimId.value ?? null)
  if (hasStore) return
  const std = arr.find(r => r.isStandard)
  if (std) sel.setSingleSelected(props.modelId, 'rims', std.rimId)
}, {immediate: true})

watch(objects, (arr) => {
  const entries = (arr || []).map(r => ({id: r.rimId, price: r.price}))
  sel.registerSectionPrices(props.modelId, 'rims', entries)
}, {immediate: true})
</script>

<style scoped></style>