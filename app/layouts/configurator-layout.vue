<template>
  <div>
    <header>
      <cfg-header/>
    </header>
    <UMain>
      <slot/>
    </UMain>
    <footer/>
  </div>
</template>
<script lang="ts" setup>
import CfgHeader from "~/components/configurator/cfg-header.vue";
</script>