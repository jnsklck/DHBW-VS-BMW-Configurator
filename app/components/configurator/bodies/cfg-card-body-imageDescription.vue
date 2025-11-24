<template>
  <div class="flex flex-col items-center gap-4">
    <img
        :alt="imageAlt"
        :src="imageSrc"
        class="w-full h-auto rounded-lg object-cover"
    >
    <p class="cfg-font-info">{{ description }}</p>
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
