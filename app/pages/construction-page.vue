<template>
  <UContainer class="content-max-width flex items-center justify-center min-h-screen">
    <div class="text-center items-center flex flex-col">
      <NuxtImg
          v-slot="{ src, isLoaded, imgAttrs }"
          :custom="true"
          alt="image"
          height=""
          src="/img/Construction.png"
          width=""
      >
        <img
            v-if="isLoaded"
            :src="src"
            v-bind="imgAttrs"
        >
        <img
            v-else
            alt="placeholder"
            src="https://placehold.co/400x400"
        >
      </NuxtImg>
      <span class="text-5xl error-font">Sorry, this page is still under construction.</span>
      <span class="text-3xl error-font">Our engineers are working to build it as soon as possible.</span>
      <standard-button
          :button-link="'/'" :button-style="'bmw-default'"
          :button-text="'Go back home'" class="mt-10"/>
    </div>
  </UContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'error-layout'
})

</script>

<style scoped>
.error-font {
  font-family: var(--font-BMW), sans-serif;
  color: var(--color-BMWblack);
  font-weight: 700;
}

.button-font {
  font-family: var(--font-BMW), sans-serif;
  font-weight: 700;
}
</style>