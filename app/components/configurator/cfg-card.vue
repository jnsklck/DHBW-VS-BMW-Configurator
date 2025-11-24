<template>
  <UCard class="max-w-[420px] rounded-xl shadow-lg">
    <template #header>
      <div class="flex items-center justify-between">
        <span class="cfg-font-header">{{ headline }}</span>
        <UCheckbox
            v-if="selectable"
            v-model="checked"
            :ui="{
      base: 'rounded-full ring ring-inset ring-accented overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2',
      indicator: 'rounded-full flex items-center justify-center size-full text-inverted bg-primary'
    }"
            color="neutral"
            icon="i-lucide-check"
            size="xl"
        />
      </div>
      <div>
        <span class="cfg-font-values"> {{ price }}</span>
      </div>
    </template>

    <slot/>

    <template #footer>
      <div class="flex justify-center items-center">
        <standard-button :button-link="buttonLink" :button-style="'bmw-transparent-dark'" :button-text="buttonText"/>
      </div>
    </template>
  </UCard>
</template>


<script setup>
const checked = defineModel('checked', {type: Boolean, default: false})

defineProps({
  headline: {type: String, default: ''},
  price: {type: String, default: ''},

  buttonText: {type: String, default: ''},
  buttonLink: {type: String, default: ''},

  selectable: {type: Boolean, default: false}
})
</script>
