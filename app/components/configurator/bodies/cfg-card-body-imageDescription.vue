<template>
  <div class="flex flex-col items-center gap-4">
    <img
        :alt="imageAlt"
        :src="imageSrc"
        class="w-full h-auto rounded-lg object-cover"
    >
    <p class="cfg-font-info description-clamp">{{ description }}</p>
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  imageSrc: string
  imageAlt?: string
  description: string
}>(), {
  imageAlt: '',
})
</script>

<style scoped>
/* Clamp plain text descriptions to 2 lines everywhere this body is used.
   This does not affect any extra content outside this component (e.g. the
   bullet list rendered in the Packages carousel). */
.description-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
