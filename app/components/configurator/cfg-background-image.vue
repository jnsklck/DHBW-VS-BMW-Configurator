<template>
  <div class="absolute inset-0 -z-10 pointer-events-none select-none">
    <img
        v-if="currentImg"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
        :src="currentImg"
        alt=""
        aria-hidden="true"
        class="w-full h-full object-cover transition-opacity duration-300"
        decoding="async"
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

// Interieur selection
const selectedInterieurId = computed<string | null>(() => {
  if (!props.modelId) return null
  const ids = sel.getSectionSelection(props.modelId, 'interieur')
  return ids.length ? ids[0] : null
})

const loaded = ref(false)
const sectionKey = computed(() => (props.activeSectionKey || '').toLowerCase())
const fileName = computed(() => {
  switch (sectionKey.value) {
    case 'rims':
    case 'rim':
      return 'rim'
    case 'engine':
      return 'front-left'
    default:
      return 'front-right'
  }
})

const currentImg = computed(() => {
  // Interieur
  if (sectionKey.value === 'interieur') {
    if (!props.modelId || !selectedInterieurId.value) return ''
    // As requested, use path without file extension
    return `/img/cfg-background/${props.modelId}/interieur/${selectedInterieurId.value}.webp`
  }

  // Others (exterier view)
  if (!props.modelId || !selectedColorId.value || !selectedRimId.value) return ''
  return `/img/cfg-background/${props.modelId}/${selectedColorId.value}/${selectedRimId.value}/${fileName.value}.webp`
})

watch(currentImg, () => {
  loaded.value = false
})

function onLoad() {
  loaded.value = true
}
</script>

<style scoped>
</style>
