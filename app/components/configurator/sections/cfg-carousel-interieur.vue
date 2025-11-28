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
              :persist-key="null"
              auto-select="none"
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

// Global store
const sel = useConfiguratorSelection()

// Store-derived selected interieur id (single-select section)
const storeSelectedInterieurId = computed<string | null>(() => {
  const ids = sel.getSectionSelection(props.modelId, 'interieur')
  return ids.length ? ids[0] : null
})

// Currently selected interieur, derived from store
const selectedInterieur = computed(() => objects.value.find(o => o.interieurId === storeSelectedInterieurId.value) || null)
const selectedInterieurName = computed(() => selectedInterieur.value?.interieurName ?? '')
const selectedInterieurPriceDisplay = computed(() => {
  const o = selectedInterieur.value
  if (!o) return ''
  return o.priceDisplay || (o.isStandard ? 'Serie' : '')
})

// v-model → store bridge (treat '' as null; ignore transient clears)
watch(selectedInterieurId, (val) => {
  const cleaned: string | null = val === '' ? null : val
  const current: string | null = storeSelectedInterieurId.value
  if (cleaned == null && current != null) {
    if (selectedInterieurId.value !== current) selectedInterieurId.value = current
    return
  }
  if (current !== cleaned) sel.setSingleSelected(props.modelId, 'interieur', cleaned)
})

// store → v-model (seed immediately on mount so grid shows persisted selection)
watch(storeSelectedInterieurId, (val) => {
  if ((selectedInterieurId.value ?? null) !== (val ?? null)) selectedInterieurId.value = val
}, {immediate: true})

// Default selection: choose standard interieur after mount to avoid hydration issues
onMounted(() => {
  watch(objects, (arr) => {
    if (!arr || arr.length === 0) return
    const hasStore = !!(storeSelectedInterieurId.value && storeSelectedInterieurId.value !== '')
    const hasVm = !!(selectedInterieurId.value && selectedInterieurId.value !== '')
    if (hasStore || hasVm) return
    const std = arr.find(it => it.isStandard)
    if (std) sel.setSingleSelected(props.modelId, 'interieur', std.interieurId)
  }, {immediate: true})
})

watch(objects, (arr) => {
  const entries = (arr || []).map(it => ({id: it.interieurId, price: it.price}))
  sel.registerSectionPrices(props.modelId, 'interieur', entries)
}, {immediate: true})
</script>

<style scoped></style>