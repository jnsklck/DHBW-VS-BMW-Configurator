<template>
  <UContainer class="global-max-width my-[48px]">
    <div class="relative gradiant-overlay">
      <NuxtPicture
          format="webp"
          src="/img/i7-banner.webp"
          class="w-full mx-auto"
          :img-attrs="{ class: 'w-full h-auto object-cover' }"
      />
      <div class="text-overlay content-max-width flex flex-col">
        <span class="header-font text-white">BMW 7er.</span>
        <span class="subheader-font text-white">Überzeugend in Design und Leistung.</span>
        <span class="mt-[40px] mb-[32px]">
          <button class="w-[264px] h-[52px] mr-[12px] bg-BMW text-white rounded-xs hover:bg-BMWhover transition-colors button-font" style="cursor: pointer">
            Konfigurieren & Preise
          </button>
          <button class="w-[264px] h-[52px] mx-[12px] bg-transparent border button-font rounded-xs text-white border-white" style="cursor: pointer">
              Jetzt entdecken
          </button>
        </span>
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">

</script>

<style scoped>
.button-font {
  font-family: var(--font-BMW), sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 26px;
}

.header-font {
  font-family: var(--font-BMW), sans-serif;
  font-weight: 500;
  font-size: 60px;
  line-height: 84px;
}

.subheader-font {
  font-family: var(--font-BMW), sans-serif;
  font-weight: 500;
  font-size: 19px;
  line-height: 30px;
}

.text-overlay {
  position: absolute;
  top: 80%;
  left: 20%;
  transform: translate(-50%, -50%);
  z-index: 3;
  text-align: left;
}

  .gradiant-overlay::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 100%);
    z-index: 1;
    pointer-events: none;
  }
</style>