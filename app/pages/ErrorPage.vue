<template>
<UContainer class="content-max-width flex items-center justify-center min-h-screen">
  <div class="text-center items-center flex flex-col">
    <span class="text-9xl error-font mb-5">404</span>
    <span class="text-5xl error-font">Page not found</span>
    <span class="text-3xl error-font">The page you are looking for does not exist.</span>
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