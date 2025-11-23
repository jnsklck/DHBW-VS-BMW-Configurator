<template>
  <div>
    <BackgroundVideo/>
    <FeatureSelector/>
    <lazy-car-banner car-model="bmw-iX3" hydrate-on-visible/>
    <lazy-car-banner car-model="bmw-7series" hydrate-on-visible/>
    <engines-list/>
  </div>
</template>

<script lang="ts" setup>

import EnginesList from "~/components/engines-list.vue";
</script>

<style>
</style>