<template>
  <div class="flex flex-col gap-6">
    <div>
      <span class="title-font">{{ displayHeadline }}</span>
    </div>
    <UCarousel
        v-slot="{ item }"
        :data-model="modelId"
        :data-section="normalizedSection"
        :items="items"
        :ui="{ item: 'basis-[70%]' }"
        arrows
        class="mx-auto max-w-lg"
    >
      <!-- Each slide contains a cfg-card. All cards share the same body content via the default slot. -->
      <cfg-card
          :key="item"
          :button-link="buttonLink"
          :button-text="buttonText"
          :price="price"
      >
        <slot/>
      </cfg-card>
    </UCarousel>
  </div>
</template>


<script lang="ts" setup>
import CfgCard from '~/components/configurator/cfg-card.vue'

/**
 * Props accepted by the carousel component. These control both the visual
 * content of the cards and the identification of the current model/section
 * so the component can perform section-specific data fetching.
 */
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

type Engine = {
  engineId: string
  modelId: string
  engineName: string | null
}

// Finished API request wiring happens below in watchEffect for the 'engine' section.
// We keep a typed ref for engines so consumers can use it safely if needed.
const engines = ref<Engine[] | null>(null)


/**
 * items
 * Computes a numeric array [0..count-1] that drives the UCarousel slides.
 * Ensures there is at least one item, even when count <= 0.
 */
const items = computed(() => Array.from({length: Math.max(1, props.count)}, (_, i) => i))

/**
 * normalizedSection
 * Derives a normalized, comparable section key from the provided sectionLabel
 * (fallback to headline). The key is lowercased and trimmed; keep this logic
 * in sync with the mapping inside getRequest().
 */
const normalizedSection = computed(() =>
    (props.sectionLabel || '')
        .toString()
        .toLowerCase()
        .trim()
)

const displayHeadline = computed(() => {
  const section = normalizedSection.value
  const meta = section ? getSectionMetaData(section) : null
  return meta?.headline || props.sectionLabel || ''
})

/**
 * getSectionMeta(section)
 * Statically maps each section key to a localized/display headline. This lets
 * us drive a dynamic headline in the UI while keeping values centralized.
 */
function getSectionMetaData(section: string): { headline: string } | null {
  switch (section) {
    case 'engine':
      return {headline: 'Antrieb'}
    case 'außenfarben':
      return {headline: 'Außenfarben'}
    case 'räder':
      return {headline: 'Räder'}
    case 'interieurdesign':
      return {headline: 'Interieurdesign'}
    case 'pakete':
      return {headline: 'Pakete'}
    case 'sonderausstattung':
      return {headline: 'Sonderausstattung'}
    case 'zubehör':
      return {headline: 'Zubehör'}
    default:
      return null
  }
}

/**
 * loading/error/data
 * Reactive state for background data fetching. Not rendered in the UI yet,
 * but available for future enhancements.
 */
const loading = ref(false)
const error = ref<string | null>(null)
// Store the last fetched payload for the active section. For the 'engine' section,
// this will be typed via the separate `engines` ref above.
const data = ref<unknown>(null)

/**
 * getRequest(section, modelId)
 * Maps a normalized section name to its API endpoint and query params.
 * Return null if the section has no configured endpoint.
 *
 * @param section - normalized section key (see normalizedSection)
 * @param modelId - identifier of the currently configured model
 * @returns An object with { url, params } or null when not handled
 */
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

/**
 * watchEffect
 * Reacts to changes in modelId and normalizedSection. When both are available
 * and a request mapping exists, it performs a background fetch using $fetch
 * and updates loading/error/data accordingly. Errors are captured and stored
 * as short messages for easier debugging.
 */
watchEffect(async () => {
  const section = normalizedSection.value
  const model = props.modelId
  const req = model && section ? getRequest(section, model) : null
  if (!req || !req.url) return
  try {
    loading.value = true
    error.value = null
    const res = await $fetch(req.url, {params: req.params})
    data.value = res
    // If we are in the engine section, also populate the typed `engines` ref
    if (section === 'engine') {
      engines.value = res as Engine[]
    }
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