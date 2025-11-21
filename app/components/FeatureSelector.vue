<template>
  <UContainer class="content-max-width mx-auto my-[64px]">
    <p class="header-font mx-auto w-max">Finden Sie Ihren BMW.</p>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-[64px]">
      <!-- first column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              v-slot="{ src, isLoaded, imgAttrs }"
              :custom="true"
              alt="image"
              height="80"
              src="/img/Neuwagen.png"
              width="80"
          >
            <img
                v-if="isLoaded"
                :src="src"
                v-bind="imgAttrs"
            >
            <img
                v-else
                alt="placeholder"
                src="https://placehold.co/80x80"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Verfügbare</span>
            <span class="title-font block">Neuwagen</span>
          </div>
          <div class="pt-[32px]">
            <standard-button
                :button-link="'/construction-page'" :button-style="'bmw-transparent-dark'"
                :button-text="'Neuwagen suchen'"/>
          </div>
        </div>
      </div>
      <!-- second column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              v-slot="{ src, isLoaded, imgAttrs }"
              :custom="true"
              alt="image"
              height="80"
              src="/img/Gebrauchtwagen.png"
              width="80"
          >
            <img
                v-if="isLoaded"
                :src="src"
                v-bind="imgAttrs"
            >
            <img
                v-else
                alt="placeholder"
                src="https://placehold.co/80x80"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Verfügbare</span>
            <span class="title-font block">Gebrauchtwagen</span>
          </div>
          <div class="pt-[32px]">
            <standard-button
                :button-link="'/construction-page'" :button-style="'bmw-transparent-dark'"
                :button-text="'Gebrauchtwagen suchen'"/>
          </div>
        </div>
      </div>
      <!-- third column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              v-slot="{ src, isLoaded, imgAttrs }"
              :custom="true"
              alt="image"
              height="80"
              src="/img/Konfigurator.png"
              width="80"
          >
            <img
                v-if="isLoaded"
                :src="src"
                v-bind="imgAttrs"
            >
            <img
                v-else
                alt="placeholder"
                src="https://placehold.co/80x80"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Fahrzeug</span>
            <span class="title-font block">konfigurieren</span>
          </div>
          <div class="pt-[32px]">
            <standard-button
                :button-link="'/configurator'" :button-style="'bmw-transparent-dark'"
                :button-text="'Konfigurieren & Preise'"/>
          </div>
        </div>
      </div>
      <!-- fourth column -->
      <div class="w-[414px] h-[311px] px-[12px] flex items-center justify-center flex-col text-center">
        <div class="h-[87px]">
          <NuxtImg
              v-slot="{ src, isLoaded, imgAttrs }"
              :custom="true"
              alt="image"
              height="80"
              src="/img/Fahrzeugempfehlung.png"
              width="80"
          >
            <img
                v-if="isLoaded"
                :src="src"
                v-bind="imgAttrs"
            >
            <img
                v-else
                alt="placeholder"
                src="https://placehold.co/80x80"
            >
          </NuxtImg>
        </div>
        <div>
          <div class="h-[76px]">
            <span class="title-font block">Intelligente</span>
            <span class="title-font block">Fahrzeugempfehlung</span>
          </div>
          <div class="pt-[32px]">
            <standard-button
                :button-link="'/construction-page'" :button-style="'bmw-transparent-dark'"
                :button-text="'Jetzt testen'"/>
          </div>
        </div>
      </div>
    </div>
  </UContainer>
</template>

<script lang="ts" setup>

</script>

<style scoped>

</style>