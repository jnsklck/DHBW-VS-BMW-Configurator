<template>
  <CfgCarouselShell :item-basis-class="'basis-[85%]'" :items="services" headline="Services">
    <template #item="{ item }">
      <cfg-card
          :checked="isSelected(item.serviceId)"
          :headline="item.serviceName"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onToggle(item.serviceId, $event)"
      >
        <CfgCardBodyImageDescription
            :description="item.serviceDescription || ''"
            :image-alt="item.serviceName"
            :image-src="imageSrcFor(item)"
        />
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <div v-if="pending" class="text-sm text-gray-500">Lade Services…</div>
  <div v-else-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyImageDescription from '~/components/configurator/bodies/cfg-card-body-imageDescription.vue'
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

// Accept modelId for consistency with sidescroller; if omitted, fall back to route
const props = defineProps<{ modelId?: string }>()

interface ServiceItem {
  serviceId: string
  serviceName: string
  serviceDescription?: string
  priceDisplay?: string
}

const {data, pending, error} = await useFetch<ServiceItem[]>(
    '/api/configurator/services',
    {key: 'services:all'}
)

const services = computed(() => data.value ?? [])

function imageSrcFor(s: ServiceItem) {
  const file = encodeURIComponent(s.serviceId) + '.webp'
  return `/img/cfg-services/${file}`
}

// Centralize selection in the global store under the current model
const sel = useConfiguratorSelection()
const route = useRoute()
const effectiveModelId = computed(() => props.modelId || (route.query.model as string) || '')

function isSelected(id: string): boolean {
  return sel.getSectionSelection(effectiveModelId.value, 'services').includes(id)
}

function onToggle(id: string, checked: boolean) {
  sel.setSelected(effectiveModelId.value, 'services', id, checked)
}
</script>

<style scoped></style>
