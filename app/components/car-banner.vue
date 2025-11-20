<template>
  <UContainer class="global-max-width my-[48px]">
    <div class="relative gradiant-overlay">
      <NuxtPicture
          :img-attrs="{ class: 'w-full h-auto object-cover' }"
          :src="displayImgSrc"
          alt="{{ displayImgAltText }}"
          class="w-full mx-auto"
          format="webp"
      />
      <div class="text-overlay content-max-width flex flex-col">
        <span class="header-font text-white">{{ displayHeaderText }}</span>
        <span class="subheader-font text-white">{{ displaySubheaderText }}</span>
        <span class="mt-[40px] mb-[32px]">
          <button
              class="w-[264px] h-[52px] mr-[12px] bg-BMW text-white rounded-xs hover:bg-BMWhover transition-colors button-font"
              style="cursor: pointer"
              @click="$emit('primary')"
          >
            {{ primaryButtonText }}
          </button>
          <button
              class="w-[264px] h-[52px] mx-[12px] bg-transparent border button-font rounded-xs text-white border-white"
              style="cursor: pointer"
              @click="$emit('secondary')"
          >
            {{ secondaryButtonText }}
          </button>
        </span>
      </div>
    </div>
  </UContainer>

</template>

<script lang="ts" setup>
const _props = withDefaults(defineProps<{
  carModel: string
  primaryButtonText?: string
  secondaryButtonText?: string
}>(), {
  primaryButtonText: 'Konfigurieren & Preise',
  secondaryButtonText: 'Jetzt entdecken'
})

const carAdvertisement: Record<string, {
  imgSrc: string;
  imgAltText: string;
  headerText: string;
  subheaderText: string
}> = {
  'bmw-iX3': {
    imgSrc: "/img/ix3-banner.webp",
    imgAltText: "BMW iX3",
    headerText: "Der neue BMW iX3",
    subheaderText: "Eine neue Ära der Fahrfreude."
  },
  'bmw-7series': {
    imgSrc: "/img/i7-banner.webp",
    imgAltText: "BMW 7 series",
    headerText: "BMW 7er.",
    subheaderText: "Überzeugend in Design und Leistung."
  }
}

const displayImgSrc = carAdvertisement[_props.carModel]?.imgSrc || ''
const displayHeaderText = carAdvertisement[_props.carModel]?.headerText || ''
const displaySubheaderText = carAdvertisement[_props.carModel]?.subheaderText || ''
const displayImgAltText = carAdvertisement[_props.carModel]?.imgAltText || ""

defineEmits<{
  (e: 'primary' | 'secondary'): void
}>()
</script>

<style scoped>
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
