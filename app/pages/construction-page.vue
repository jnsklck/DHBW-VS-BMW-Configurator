<template>
  <UContainer class="content-max-width flex items-center justify-center min-h-screen">
    <div class="text-center items-center flex flex-col">
      <NuxtImg
          src="/img/Construction.png"
          alt="image"
          width=""
          height=""
          :custom="true"
          v-slot="{ src, isLoaded, imgAttrs }"
      >
        <img
            v-if="isLoaded"
            v-bind="imgAttrs"
            :src="src"
        >
        <img
            v-else
            src="https://placehold.co/400x400"
            alt="placeholder"
        >
      </NuxtImg>
      <span class="text-5xl error-font">Sorry, this page is still under construction.</span>
      <span class="text-3xl error-font">Our engineers are working to build it as soon as possible.</span>
      <button class="w-[264px] h-[52px] mt-[40px] bg-BMW text-white rounded-xs hover:bg-BMWhover transition-colors button-font" style="cursor: pointer" @click="() => navigateTo('/')">
        Go back home
      </button>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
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