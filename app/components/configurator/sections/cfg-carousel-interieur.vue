<template>
  <CfgCarouselShell v-if="!pending && !error" :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Interieur">
    <template #item>
      <cfg-card
          :headline="selectedInterieurName ? selectedInterieurName : 'Interieur'" :price="selectedInterieurPriceDisplay"
          :selectable="false" button-text="Details anzeigen">
        <div>
          <CfgCardBodyImageGrid
              v-model:selected-id="selectedId"
              :items="objects"
              id-field="interieurId"
              image-base-path="/img/cfg-interieur"
              is-standard-field="isStandard"
              name-field="interieurName"
              price-display-field="priceDisplay"
          />
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>
  <div v-if="pending" class="text-sm text-gray-500">Lade Interieur…</div>
  <div v-else-if="error" class="text-sm text-red-600">{{ error?.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>

import CfgCard from "~/components/configurator/cfg-card.vue";
import CfgCardBodyImageGrid from "~/components/configurator/bodies/cfg-card-body-imageGrid.vue";
import CfgCarouselShell from "~/components/configurator/cfg-carousel-shell.vue";
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface Interieur {
  interieurId: string
  interieurName: string
  interieurType: string
  price?: number
  priceDisplay?: string
  isStandard: boolean
}

const props = defineProps<{ modelId: string }>()

const {data, pending, error} = await useFetch<Interieur[]>(
    '/api/configurator/interieurByModel',
    {
      params: {modelId: props.modelId},
      key: () => `interieur:${props.modelId}`,
    }
)

const objects = computed(() => data.value ?? [])

// Read and Write Selected from central store
const sel = useConfiguratorSelection()

const storeSelectedInterieurId = computed<string | null>(() => {
  const ids = sel.getSectionSelection(props.modelId, 'interieur')
  return ids.length ? ids[0] : null
})

const selectedId = computed<string | null>({
  get: () => storeSelectedInterieurId.value,
  set: (val) => {
    const cleaned = val === '' ? null : val
    sel.setSingleSelected(props.modelId, 'interieur', cleaned)
  }
})

const selectedInterieur = computed(() => objects.value.find(o => o.interieurId === storeSelectedInterieurId.value) || null)
const selectedInterieurName = computed(() => selectedInterieur.value?.interieurName ?? '')
const selectedInterieurPriceDisplay = computed(() => {
  const o = selectedInterieur.value
  if (!o) return ''
  return o.priceDisplay || (o.isStandard ? 'Serie' : '')
})

// Default selection
watch(objects, (arr) => {
  if (!arr || arr.length === 0) return
  const hasStore = !!(storeSelectedInterieurId.value ?? null)
  if (hasStore) return
  const std = arr.find(it => it.isStandard)
  if (std) sel.setSingleSelected(props.modelId, 'interieur', std.interieurId)
}, {immediate: true})

watch(objects, (arr) => {
  const entries = (arr || []).map(it => ({id: it.interieurId, price: it.price}))
  sel.registerSectionPrices(props.modelId, 'interieur', entries)
}, {immediate: true})
</script>

<style scoped></style>