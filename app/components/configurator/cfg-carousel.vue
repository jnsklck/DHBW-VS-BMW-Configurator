<script lang="ts" setup>
const items = [
  'https://picsum.photos/528/528?random=1',
  'https://picsum.photos/528/528?random=2',
  'https://picsum.photos/528/528?random=3',
  'https://picsum.photos/528/528?random=4',
  'https://picsum.photos/528/528?random=5',
  'https://picsum.photos/528/528?random=6'
]
</script>

<template>
  <UCarousel
      v-slot="{ item }"
      :items="items"
      :ui="{
      item: 'basis-[70%] transition-opacity [&:not(.is-snapped)]:opacity-10'
    }"
      arrows
      class="mx-auto max-w-sm"
      class-names
  >
    <img :src="item" class="rounded-lg" height="264" width="264">
  </UCarousel>
</template>