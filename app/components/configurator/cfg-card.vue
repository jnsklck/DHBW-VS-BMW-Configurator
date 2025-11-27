<template>
  <UCard :class="['w-[420px] rounded-xl shadow-lg  min-w-[420px]', dimmed ? 'opacity-60' : '']">
    <template #header>
      <div class="flex items-center justify-between">
        <div class="flex flex-col">
          <span class="cfg-font-header leading-none">{{ headline }}</span>
          <span class="cfg-font-values">{{ price }}</span>
        </div>
        <UCheckbox
            v-if="selectable"
            v-model="checked"
            :disabled="disabled"
            :ui="{
              base: 'rounded-lg w-9 h-9'
            }"
            class="self-center"
            color="neutral"
            icon="i-lucide-check"
        />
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

  selectable: {type: Boolean, default: false},
  // When true, the checkbox is disabled (used e.g. for options included via package)
  disabled: {type: Boolean, default: false},
  // When true, visually dim the entire card (used together with disabled)
  dimmed: {type: Boolean, default: false},
})
</script>
