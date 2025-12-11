<template>
  <!-- Render one card per assistance option in the carousel -->
  <CfgCarouselShell
      v-if="!pendingOpts && !errorOpts"
      :item-basis-class="'basis-[85%]'"
      :items="options"
      headline="Fahrassistenz">
    <template #item="{ item }">
      <cfg-card
          :checked="isSelected(item.optionId) || isLocked(item.optionId)"
          :dimmed="isLocked(item.optionId)"
          :disabled="isLocked(item.optionId)"
          :headline="item.optionName"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onToggle(item.optionId, $event)"
      >
        <div class="space-y-2">
          <span v-if="isLocked(item.optionId)" class="text-[11px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">Im Paket enthalten</span>
          <CfgCardBodyImageDescription
              :description="item.optionDescription || ''"
              :image-alt="item.optionName"
              :image-src="'/img/cfg-equipment-options/' + item.optionId + '.webp'"
          />
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <!-- Loading / Error states -->
  <div v-if="pendingOpts" class="text-sm text-gray-500">Lade Assistenzsysteme…</div>
  <div v-else-if="errorOpts" class="text-sm text-red-600">Fehler beim Laden</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyImageDescription from '~/components/configurator/bodies/cfg-card-body-imageDescription.vue'
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface DriverAssistOption {
  optionId: string
  optionName: string
  optionDescription?: string
  price?: number
  priceDisplay?: string
  isDriverAssistance?: boolean
}

const props = defineProps<{ modelId: string }>()

const {data: optionsData, pending: pendingOpts, error: errorOpts} = await useFetch<DriverAssistOption[]>(
    '/api/configurator/driverAssistanceOptions',
    {key: 'driver-assistance:all'}
)

const options = computed(() => optionsData.value ?? [])

// Read and Write Selected from central store
const sel = useConfiguratorSelection()

function isSelected(id: string): boolean {
  return sel.getSectionSelection(props.modelId, 'assistance').includes(id)
}

function onToggle(id: string, checked: boolean) {
  if (isLocked(id)) return
  sel.setSelected(props.modelId, 'assistance', id, checked)
}

function isLocked(id: string): boolean {
  return sel.isAssistanceIncluded(props.modelId, id)
}

// Add to total price
watch(options, (arr) => {
  const entries = (arr || []).map(o => ({id: o.optionId, price: o.price}))
  sel.registerSectionPrices(props.modelId, 'assistance', entries)
}, {immediate: true})
</script>

<style scoped></style>
