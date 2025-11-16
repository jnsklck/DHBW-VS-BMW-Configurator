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
            <button
                class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer"
                @click="() => navigateTo('/construction-page')">
              Gebrauchtwagen suchen
            </button>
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
            <button
                class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer"
                @click="() => navigateTo('/construction-page')">
              Konfigurieren & Preise
            </button>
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
            <button
                class="w-[236px] h-[52px] bg-transparent border button-font rounded-xs" style="cursor: pointer"
                @click="() => navigateTo('/construction-page')">
              Jetzt testen
            </button>
          </div>
        </div>
      </div>
    </div>
  </UContainer>
</template>

<script lang="ts" setup>

const activeDropdown = ref<string | null>(null)

const toggleDropdown = (dropdown: string) => {
  if (activeDropdown.value === dropdown) {
    activeDropdown.value = null
  } else {
    activeDropdown.value = dropdown
  }
}

// Watch for changes in activeDropdown and toggle body scroll
watch(activeDropdown, (newValue) => {
  if (newValue) {
    // Disable scrolling
    document.body.style.overflow = 'hidden'
  } else {
    // Enable scrolling
    document.body.style.overflow = ''
  }
})

onMounted(() => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      activeDropdown.value = null
    }
  })
})

// Cleanup: Re-enable scrolling when component is unmounted
onUnmounted(() => {
  document.body.style.overflow = ''
})

</script>

<style scoped>

.title-font {
  font-family: var(--font-BMW), sans-serif;
  color: var(--color-BMWblack);
  font-weight: 500;
  font-size: 28px;
  line-height: 38px;
}

</style>