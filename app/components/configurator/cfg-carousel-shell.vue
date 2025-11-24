<template>
  <div class="flex flex-col gap-6">
    <div v-if="headline">
      <span class="title-font">{{ headline }}</span>
    </div>
    <UCarousel
        v-slot="{ item, index }"
        :arrows="(items?.length || 0) > 1"
        :items="items"
        :ui="{ item: itemBasisClass }"
        class="mx-auto w-full max-w-[550px]"
    >
      <slot :index="index" :item="item" name="item"/>
    </UCarousel>
  </div>
</template>

<script lang="ts" setup>

defineProps<{
  items: unknown[]
  headline: string
  itemBasisClass?: string
}>()
</script>

<style scoped>
</style>
