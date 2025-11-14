<template>
  <UContainer class="content-max-width mx-auto my-[64px]">
    <p class="header-font mx-auto w-max">Finden Sie Ihren BMW.</p>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-[64px]">
      <!-- first column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              src="/img/Neuwagen.png"
              alt="image"
              width="80"
              height="80"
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
                src="https://placehold.co/80x80"
                alt="placeholder"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Verfügbare</span>
            <span class="title-font block">Neuwagen</span>
          </div>
          <div class="pt-[32px]">
            <button class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer">
              Neuwagen suchen
            </button>
          </div>
          </div>
      </div>
      <!-- second column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              src="/img/Gebrauchtwagen.png"
              alt="image"
              width="80"
              height="80"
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
                src="https://placehold.co/80x80"
                alt="placeholder"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Verfügbare</span>
            <span class="title-font block">Gebrauchtwagen</span>
          </div>
          <div class="pt-[32px]">
            <button class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer" @click="() => navigateTo('/construction-page')">
              Gebrauchtwagen suchen
            </button>
          </div>
        </div>
      </div>
      <!-- third column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              src="/img/Konfigurator.png"
              alt="image"
              width="80"
              height="80"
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
                src="https://placehold.co/80x80"
                alt="placeholder"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Fahrzeug</span>
            <span class="title-font block">konfigurieren</span>
          </div>
          <div class="pt-[32px]">
            <button class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer" @click="() => navigateTo('/construction-page')">
              Konfigurieren & Preise
            </button>
          </div>
        </div>
      </div>
      <!-- fourth column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              src="/img/Fahrzeugempfehlung.png"
              alt="image"
              width="80"
              height="80"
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
                src="https://placehold.co/80x80"
                alt="placeholder"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Intelligente</span>
            <span class="title-font block">Fahrzeugempfehlung</span>
          </div>
          <div class="pt-[32px]">
            <button class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer" @click="() => navigateTo('/construction-page')">
              Jetzt testen
            </button>
          </div>
        </div>
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
</script>

<style scoped>

.header-font {
  font-family: var(--font-BMW), sans-serif;
  color: var(--color-BMWblack);
  font-size: 45px;
  font-weight: 500;
  line-height: 62px;
}

.title-font {
  font-family: var(--font-BMW), sans-serif;
  color: var(--color-BMWblack);
  font-weight: 500;
  font-size: 25px;
  line-height: 38px;
}

.button-font {
  font-family: var(--font-BMW), sans-serif;
  color: var(--color-BMWblack);
  font-weight: 700;
  font-size: 16px;
  line-height: 26px;
}

</style>