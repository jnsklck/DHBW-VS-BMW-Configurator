<template>
  <CfgCarouselShell :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Interieur">
    <template #item>
      <cfg-card
          :headline="selectedInterieurName ? selectedInterieurName : 'Interieur'" :price="selectedInterieurPriceDisplay"
          :selectable="false" button-text="Details anzeigen">
        <div>
          <div v-if="pending" class="text-sm text-gray-500">Lade Interieur…</div>
          <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>

          <CfgCardBodyImageGrid
              v-else
              v-model:selected-id="selectedInterieurId"
              :items="objects"
              :persist-key="`cfg:selectedInterieur:${props.modelId}`"
              auto-select="standard-first"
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

// Parent can bind via v-model:selectedInterieurId
const selectedInterieurId = defineModel<string | null>('selectedInterieurId', {default: null})

const {data, pending, error} = await useFetch<Interieur[]>(
    '/api/configurator/interieurByModel',
    {
      params: {modelId: props.modelId},
      key: () => `interieur:${props.modelId}`,
    }
)

const objects = computed(() => data.value ?? [])

// Currently selected rim (object) and its name, derived from selectedInterieurId
const selectedInterieur = computed(() => objects.value.find(o => o.interieurId === selectedInterieurId.value) || null)
const selectedInterieurName = computed(() => selectedInterieur.value?.interieurName ?? '')
const selectedInterieurPriceDisplay = computed(() => {
  const o = selectedInterieur.value
  if (!o) return ''
  return o.priceDisplay || (o.isStandard ? 'Serie' : '')
})

// Register prices and sync selection into global store for total calculation
const sel = useConfiguratorSelection()

watch(objects, (arr) => {
  const entries = (arr || []).map(it => ({id: it.interieurId, price: it.price}))
  sel.registerSectionPrices(props.modelId, 'interieur', entries)
}, {immediate: true})

watch(selectedInterieurId, (val) => {
  sel.setSingleSelected(props.modelId, 'interieur', val)
}, {immediate: true})
</script>

<style scoped></style>