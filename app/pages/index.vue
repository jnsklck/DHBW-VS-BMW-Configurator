<template>
  <div>
    <BackgroundVideo/>
    <FeatureSelector/>
    <lazy-car-banner hydrate-on-visible/>
    <engines-list/>
  </div>
</template>

<script lang="ts" setup>

import EnginesList from "~/components/engines-list.vue";
</script>

<style>
</style>