<template>
  <CfgCarouselShell :item-basis-class="'basis-[80%]'" :items="engines" headline="Antrieb">
    <template #item="{ item }">
      <cfg-card :headline="item.engineName ?? '—'" :price="item.priceDisplay || ''" button-text="Auswählen">
        <div class="text-sm text-gray-600">
          <span v-if="item.fuelType">{{ item.fuelType }}</span>
          <span v-if="item.powerKw"> • {{ item.powerKw }} kW</span>
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <div v-if="pending" class="text-sm text-gray-500">Lade Antriebe…</div>
  <div v-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'

interface Engine {
  engineId: string
  modelId: string
  engineName: string | null
  fuelType?: string
  powerKw?: number
  priceDisplay?: string
}

const props = defineProps<{ modelId: string }>()

const {data, pending, error} = await useFetch<Engine[]>(
    '/api/configurator/enginesByModel',
    {
      params: {modelId: props.modelId},
      key: () => `engines:${props.modelId}`,
    }
)

const engines = computed(() => data.value ?? [])
</script>

<style scoped>
</style>
