<template>
  <UCarousel
      v-slot="{ item }"
      :data-model="modelId"
      :data-section="normalizedSection"
      :items="items"
      :ui="{ item: 'basis-[70%] transition-opacity [&:not(.is-snapped)]:opacity-10' }"
      arrows
      class="mx-auto max-w-sm"
  >
    <!-- Each slide contains a cfg-card. All cards share the same body content via the default slot. -->
    <cfg-card
        :key="item"
        :button-link="buttonLink"
        :button-text="buttonText"
        :headline="headline"
        :price="price"
    >
      <slot/>
    </cfg-card>
  </UCarousel>
</template>


<script lang="ts" setup>
import CfgCard from '~/components/configurator/cfg-card.vue'

const props = defineProps({
  // Cfg-Card Information
  count: {type: Number, default: 1},
  headline: {type: String, default: ''},
  price: {type: String, default: ''},
  buttonText: {type: String, default: ''},
  buttonLink: {type: String, default: ''},
  // Identification of the model currently being configured
  modelId: {type: String, default: ''},
  // Which sidescroller section this carousel instance represents (e.g. "engine")
  sectionLabel: {type: String, default: ''},
})

const items = computed(() => Array.from({length: Math.max(1, props.count)}, (_, i) => i))

// Normalize section label to a simple, comparable key
const normalizedSection = computed(() =>
    (props.sectionLabel || props.headline || '')
        .toString()
        .toLowerCase()
        .trim()
)

// Background data loading based on section + model
const loading = ref(false)
const error = ref<string | null>(null)
const data = ref<unknown>(null)

// Simple mapping from section → endpoint path and request builder
function getRequest(section: string, modelId: string) {
  switch (section) {
    case 'engine':
      return {
        url: '/api/configurator/enginesByModel',
        params: {model: modelId},
      }
      // Extend here as more APIs become available, e.g.:
      // case 'aussenfarben':
      //   return { url: '/api/configurator/exteriorColorsByModel', params: { model: modelId } }
    default:
      return null
  }
}

watchEffect(async () => {
  const section = normalizedSection.value
  const model = props.modelId
  const req = model && section ? getRequest(section, model) : null
  if (!req) return
  try {
    loading.value = true
    error.value = null
    data.value = await $fetch(req.url, {params: req.params})
  } catch (e: unknown) {
    // Swallow errors but store a simple message for debugging
    if (typeof e === 'object' && e !== null) {
      const anyErr = e as { data?: { message?: string }; message?: string }
      error.value = anyErr.data?.message || anyErr.message || 'Failed to load data'
    } else {
      error.value = 'Failed to load data'
    }
  } finally {
    loading.value = false
  }
})
</script>