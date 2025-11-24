<template>
  <UContainer class="footer-wrapper global-max-width bg-BMWgrey">
    <div class="content-max-width mb-[32px]">
      <div class="h-[130px] flex items-center">
        <div class="flex-none px-(--gap-BMW)">
          <NuxtImg
              alt="BMW Logo"
              class="w-[122px] h-[122px] mx-auto"
              format="webp"
              src="/img/social-logos-grey-bg.webp"
          />
        </div>
        <div class="flex-auto px-(--gap-BMW)">
          <span class="text-BMWblack subheader-font">Freude am Fahren.</span>
        </div>
      </div>
      <div class="footer-border-wrapper content-max-width">
        <div class="footer-border"/>
      </div>
      <div class="footer-links my-(--gap-BMW)">
        <div class="grid grid-cols-3">
          <div class="footer-link-column flex flex-col">
            <span class="title-font mb-[32px]">BMW erleben</span>
            <NuxtLink class="footer-link link-font" to="/construction-page">BMW.com</NuxtLink>
            <NuxtLink class="footer-link link-font" to="/construction-page">BMW Group</NuxtLink>
            <NuxtLink class="footer-link link-font" to="/construction-page">BMW Karriere</NuxtLink>
          </div>
          <div class="footer-link-columnn flex flex-col">
            <span class="title-font mb-[32px]">Service & Zubehör</span>
            <NuxtLink class="footer-link link-font" to="/construction-page">Original BMW Zubehör</NuxtLink>
            <NuxtLink class="footer-link link-font" to="/construction-page">BMW Financial Services</NuxtLink>
            <NuxtLink class="footer-link link-font" to="/construction-page">BMW Lifestyle Store</NuxtLink>
          </div>
          <div class="footer-link-column flex flex-col">
            <span class="title-font mb-[32px]">Modelle</span>
            <NuxtLink class="footer-link link-font" to="/configurator?model=bmw_ix3">BMW iX3</NuxtLink>
            <NuxtLink class="footer-link link-font" to="/configurator?model=bmw_x3">BMW X3</NuxtLink>
            <NuxtLink class="footer-link link-font" to="/configurator?model=bmw_7">BMW 7er</NuxtLink>
          </div>
        </div>
      </div>
      <div class="footer-border-wrapper content-max-width">
        <div class="footer-border"/>
      </div>
      <div class="h-[90px] flex items-center justify-between">
        <div class="px-(--gap-BMW)">
          © BMW AG
        </div>
        <div class="footer-social-icons px-(--gap-BMW) flex items-center">
          <NuxtLink aria-label="BMW Facebook" class="footer-icon-link" to="https://www.facebook.com/BMW/">
            <UIcon :size="25" name="lineicons:facebook"/>
          </NuxtLink>
          <NuxtLink aria-label="BMW Instagram" class="footer-icon-link" to="https://www.instagram.com/bmw/">
            <UIcon :size="25" name="lineicons:instagram"/>
          </NuxtLink>
          <NuxtLink aria-label="BMW YouTube" class="footer-icon-link" to="https://www.youtube.com/@BMW">
            <UIcon :size="25" name="lineicons:youtube"/>
          </NuxtLink>
          <NuxtLink id="right-icon" aria-label="BMW X (Twitter)" class="footer-icon-link" to="https://x.com/BMW">
            <UIcon :size="25" name="lineicons:x"/>
          </NuxtLink>
        </div>
      </div>
    </div>
  </UContainer>
</template>


<script lang="ts" setup>
</script>

<style scoped>

.footer-border-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  box-sizing: border-box;
}

.footer-border {
  height: 1px;
  width: 100%;
  background-color: rgb(187, 187, 187);
}

.footer-link-column {
  padding: 0 var(--gap-BMW);
}

.footer-icon-link {
  padding: 0 32px;
  display: flex;
  align-items: center;
  color: var(--color-BMWblack);
  transition: color 0.2s, transform 0.2s;
}

.footer-icon-link:hover {
  color: var(--color-BMW) !important;
}

#right-icon {
  padding-right: 0;
}

</style>