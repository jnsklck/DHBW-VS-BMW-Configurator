<template>
  <CfgCarouselShell :item-basis-class="'basis-[90%]'" :items="[{}]" headline="Felgen">
    <template #item>
      <cfg-card
          :headline="selectedRimName ? selectedRimName : 'Felge'" :price="selectedRimsPriceDisplay"
          :selectable="false" button-text="Details anzeigen">
        <div>
          <div v-if="pending" class="text-sm text-gray-500">Lade Felgen…</div>
          <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>

          <CfgCardBodyImageGrid
              v-else
              v-model:selected-id="selectedRimId"
              :items="objects"
              :persist-key="`cfg:selectedRim:${props.modelId}`"
              auto-select="standard-first"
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
</script>

<style scoped></style>