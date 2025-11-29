<template>
  <div :data-model="modelId">
    <cfg-modal/>
  </div>

</template>

<script lang="ts" setup>
import CfgModal from "~/components/configurator/modals/cfg-modal.vue";

definePageMeta({
  layout: 'configurator-layout'
})

const modelId = useRoute().query.model

</script>