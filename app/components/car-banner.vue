<template>
  <div
      v-for="m in modelsList"
      :key="m.modelId"
      class="global-max-width my-[48px]"
  >
    <div class="relative gradiant-overlay">
      <NuxtPicture
          :alt="bannerImgAltText(m)"
          :img-attrs="{ class: 'w-full h-auto object-cover' }"
          :src="bannerImgSrc(m)"
          class="w-full mx-auto"
          format="webp"
      />
      <div class="text-overlay content-max-width flex flex-col">
        <span class="header-font text-white">{{ m.slogan || '' }}</span>
        <span class="subheader-font text-white">{{ m.subslogan || '' }}</span>
        <span class="mt-[40px] mb-[32px] flex gap-6">
          <standard-button
              :button-link="'/configurator?model=' + encodeURIComponent(m.modelId)" :button-style="'bmw-default'"
              :button-text="'Konfigurieren & Preise'"/>
          <standard-button
              :button-link="`/construction-page`" :button-style="'bmw-transparent-light'"
              :button-text="'Jetzt entdecken'"/>
        </span>
      </div>
    </div>
  </div>

</template>

<script lang="ts" setup>

type Model = {
  modelId: string
  modelName: string | null
  vehicleType: string | null
  modelSeries: string | null
  slogan: string | null
  subslogan: string | null
  bannerImage: string | null
}

const {data} = await useFetch<Model[]>('/api/configurator/models')
const modelsList = computed(() => data.value ?? [])

function bannerImgAltText(m: Model): string {
  return m.modelName ?? m.modelId
}

function bannerImgSrc(m: Model): string {
  return m.bannerImage ? `/img/${m.bannerImage}` : '/img/ix3-banner.webp'
}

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
