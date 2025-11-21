<template>
  <div>
    <header>
      <cfg-header/>
    </header>
    <main>
      <cfg-tab-slider/>
    </main>
  </div>
</template>

<script lang="ts" setup>

import CfgHeader from "~/components/configurator/cfg-header.vue";
import CfgTabSlider from "~/components/configurator/cfg-tab-slider.vue";

definePageMeta({
  layout: 'configurator-layout'
})

</script>

<style>
</style>