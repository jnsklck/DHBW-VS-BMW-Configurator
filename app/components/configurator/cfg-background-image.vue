<template>
  <!-- Full-bleed background image that sits behind the entire configurator -->
  <div class="absolute inset-0 -z-10 pointer-events-none select-none">
    <img
        v-if="currentSrc"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
        :src="currentSrc"
        alt=""
        aria-hidden="true"
        class="w-full h-full object-cover transition-opacity duration-300"
        decoding="async"
        @error="onError"
        @load="onLoad"
    >
  </div>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface Props {
  modelId?: string
  activeSectionKey?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelId: '',
  activeSectionKey: 'engine',
})

const sel = useConfiguratorSelection()

const selectedColorId = computed<string | null>(() => {
  if (!props.modelId) return null
  const ids = sel.getSectionSelection(props.modelId, 'color')
  return ids.length ? ids[0] : null
})

const selectedRimId = computed<string | null>(() => {
  if (!props.modelId) return null
  const ids = sel.getSectionSelection(props.modelId, 'rims')
  return ids.length ? ids[0] : null
})

// Build candidate URLs by specificity, falling back to broader defaults
const candidates = computed(() => {
  const list: string[] = []
  const model = props.modelId || 'default'
  const section = (props.activeSectionKey || 'engine').toLowerCase()
  const color = selectedColorId.value || 'default'
  const rim = selectedRimId.value || 'default'

  // Most specific → least specific
  // 1) /img/cfg-background/{model}/{section}/{color}-{rim}.webp
  list.push(`/img/cfg-background/${model}/${section}/${color}-${rim}.webp`)
  // 2) color only
  list.push(`/img/cfg-background/${model}/${section}/${color}.webp`)
  // 3) rim only
  list.push(`/img/cfg-background/${model}/${section}/${rim}.webp`)
  // 4) section default for model
  list.push(`/img/cfg-background/${model}/${section}/default.webp`)
  // 5) model default
  list.push(`/img/cfg-background/${model}/default.webp`)
  // 6) global default
  list.push('/img/cfg-background/default.webp')

  // De-duplicate while preserving order
  return Array.from(new Set(list))
})

const idx = ref(0)
const loaded = ref(false)
const currentSrc = computed(() => candidates.value[idx.value] || '')

watch([() => props.modelId, () => props.activeSectionKey, selectedColorId, selectedRimId], () => {
  // Reset to the most specific image whenever inputs change
  idx.value = 0
  loaded.value = false
})

function onLoad() {
  loaded.value = true
}

function onError() {
  // Try next candidate until one loads
  if (idx.value < candidates.value.length - 1) {
    idx.value++
    loaded.value = false
  }
}
</script>

<style scoped>
</style>
