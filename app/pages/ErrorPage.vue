<template>
  <UContainer class="content-max-width flex items-center justify-center min-h-screen">
    <div class="text-center items-center flex flex-col">
      <span class="text-9xl error-font mb-5">404</span>
      <span class="text-5xl error-font">Page not found</span>
      <span class="text-3xl error-font">The page you are looking for does not exist.</span>
      <standard-button
          :button-link="'/'" :button-style="'bmw-default'"
          :button-text="'Go back home'"/>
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