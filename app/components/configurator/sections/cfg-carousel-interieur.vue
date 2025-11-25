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

interface Interieur {
  interieurId: string
  interieurName: string
  interieurType: string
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

// Derived lists for the image grid body
const imageList = computed(() => objects.value.map(o => imageUrl(o)))
const labelList = computed(() => objects.value.map(o => `${o.interieurName} ${o.priceDisplay || (o.isStandard ? 'Serie' : '')}`.trim()))
const selectedIndex = computed(() => objects.value.findIndex(o => o.interieurId === selectedInterieurId.value))

// Persist selection across remounts, like engine does
const selectedInterieurState = useState<string | null>(
    `cfg:selectedInterieur:${props.modelId}`,
    () => null,
)
const defaultInitDone = useState<boolean>(
    `cfg:interieurInit:${props.modelId}`,
    () => false,
)

// If model is empty but we have a persisted selection, sync it in
watchEffect(() => {
  if (selectedInterieurId.value == null && selectedInterieurState.value != null) {
    selectedInterieurId.value = selectedInterieurState.value
  }
})

// Always persist changes
watch(selectedInterieurId, (val) => {
  selectedInterieurState.value = val
})

// Initialize default selection once when data arrives
watch(objects, (arr) => {
  if (!arr || arr.length === 0) return
  if (defaultInitDone.value) return

  if (selectedInterieurId.value != null) {
    defaultInitDone.value = true
    selectedInterieurState.value = selectedInterieurId.value
    return
  }

  const std = arr.find(o => o.isStandard)
  const pick = std || arr[0]
  if (pick) {
    selectedInterieurId.value = pick.interieurId
    selectedInterieurState.value = pick.interieurId
  }
  defaultInitDone.value = true
}, {immediate: true})

function onGridSelect(index: number) {
  const o = objects.value[index]
  if (o) selectedInterieurId.value = o.interieurId
}

function imageUrl(o: Interieur) {
  const a = (o.interieurId + '.webp') || ''
  if (!a) return ''
  return `/img/cfg-interieur/${a}`
}
</script>

<style scoped></style>