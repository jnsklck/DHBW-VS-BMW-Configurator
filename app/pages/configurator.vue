<template>
  <div>
    <header>
      <cfg-header/>
    </header>
    <main>
      <cfg-tab-slider class="mt-12 ml-12"/>
      <cfg-carousel/>
    </main>
  </div>
</template>

<script lang="ts" setup>

import CfgHeader from "~/components/configurator/cfg-header.vue";
import CfgTabSlider from "~/components/configurator/cfg-tab-slider.vue";
import CfgCarousel from "~/components/configurator/cfg-carousel.vue";

definePageMeta({
  layout: 'configurator-layout'
})

</script>

<style>
</style>