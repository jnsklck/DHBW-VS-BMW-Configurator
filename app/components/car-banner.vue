<template>
  <UContainer class="global-max-width my-[48px]">
    <div class="relative gradiant-overlay">
      <NuxtPicture
          :img-attrs="{ class: 'w-full h-auto object-cover' }"
          :src="imgSrc"
          class="w-full mx-auto"
          format="webp"
      />
      <div class="text-overlay content-max-width flex flex-col">
        <span class="header-font text-white">{{ headerText }}</span>
        <span class="subheader-font text-white">{{ subheaderText }}</span>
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
  imgSrc: string
  headerText: string
  subheaderText: string
  primaryButtonText?: string
  secondaryButtonText?: string
}>(), {
  primaryButtonText: 'Konfigurieren & Preise',
  secondaryButtonText: 'Jetzt entdecken'
})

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
