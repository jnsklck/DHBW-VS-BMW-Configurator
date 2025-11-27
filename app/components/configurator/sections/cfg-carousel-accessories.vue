<template>
  <CfgCarouselShell :item-basis-class="'basis-[85%]'" :items="accessories" headline="Zubehör">
    <template #item="{ item }">
      <cfg-card
          :checked="isSelected(item.accessoryId)"
          :headline="item.accessoryName"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onToggle(item.accessoryId, $event)"
      >
        <CfgCardBodyImageDescription
            :description="item.accessoryDescription"
            :image-alt="item.accessoryName"
            :image-src="imageSrcFor(item)"
        />
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <div v-if="pending" class="text-sm text-gray-500">Lade Zubehör…</div>
  <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyImageDescription from '~/components/configurator/bodies/cfg-card-body-imageDescription.vue'
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

// Accept modelId to register prices and sync selection with global store
const props = defineProps<{ modelId: string }>()

interface Accessory {
  accessoryId: string
  accessoryName: string
  accessoryDescription: string
  price?: number
  priceDisplay?: string
}

const {data, pending, error} = await useFetch<Accessory[]>(
    '/api/configurator/accessories',
    {key: 'accessories:all'}
)

const accessories = computed(() => data.value ?? [])

function imageSrcFor(a: Accessory) {
  const file = encodeURIComponent(a.accessoryId) + '.webp'
  return `/img/cfg-accessories/${file}`
}

// Global selection/price store
const sel = useConfiguratorSelection()

function isSelected(id: string): boolean {
  return sel.getSectionSelection(props.modelId, 'accessories').includes(id)
}

function onToggle(id: string, checked: boolean) {
  sel.setSelected(props.modelId, 'accessories', id, checked)
}

// Register accessories prices for total price calculation
watch(accessories, (arr) => {
  const entries = (arr || []).map(a => ({id: a.accessoryId, price: a.price}))
  sel.registerSectionPrices(props.modelId, 'accessories', entries)
}, {immediate: true})
</script>

<style scoped></style>
