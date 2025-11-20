<template>
  <button
      :class="[
        'w-[264px] h-[52px] mt-[40px] rounded-xs transition-colors button-font',
        displayStyle.bg,
        displayStyle.hover,
        displayStyle.text
      ]"
      style="cursor: pointer"
      @click="navigateTo(buttonLink)">
    {{ buttonText }}
  </button>
</template>

<script lang="ts" setup>

type typeButtonStyle = keyof typeof buttonStyles

const props = defineProps<{
  buttonText: string
  buttonLink: string
  buttonStyle: typeButtonStyle
}>()

const buttonStyles: Record<string, {
  bg: string;
  hover: string;
  text: string;
  border?: string
}> = {
  'bmw-default': {
    bg: 'bg-BMW',
    hover: 'hover:bg-BMWhover',
    text: 'text-white'
  },
  'bmw-transparent-dark': {
    bg: 'bg-color-BMWblack', // needs changing to #262626
    hover: 'hover:bg-color-BMWblack hover:text-white', // needs changing to #262626
    text: 'var(--color-BMWblack)',
    border: 'var(--color-BMWblack)'
  },
  'bmw-transparent-light': {
    bg: 'bg-white',
    hover: 'hover:bg-white hover:text--color-BMWblack', // needs changing to #262626
    text: 'text-white',
    border: 'border-white'
  },
} as const

const displayStyle = buttonStyles[props.buttonStyle]
</script>

