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

// Accept modelId for consistency with sidescroller (not used for accessories currently)
defineProps<{ modelId?: string }>()

interface Accessory {
  accessoryId: string
  accessoryName: string
  accessoryDescription: string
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

// Persist multi-selection of accessories across remounts
const selectedAccessoryIds = useState<string[]>('cfg:selectedAccessories', () => [])

function isSelected(id: string): boolean {
  return selectedAccessoryIds.value.includes(id)
}

function onToggle(id: string, checked: boolean) {
  const set = new Set(selectedAccessoryIds.value)
  if (checked) set.add(id)
  else set.delete(id)
  selectedAccessoryIds.value = Array.from(set)
}
</script>

<style scoped></style>
