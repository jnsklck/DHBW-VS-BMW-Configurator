<template>
  <button
      :class="[
        'w-[264px] h-[52px] rounded-lg transition-colors button-font',
        displayStyle.bg,
        displayStyle.hover,
        displayStyle.text,
        displayStyle.border
      ]"
      style="cursor: pointer"
      @click="handleClick">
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
    bg: 'bg-transparent',
    hover: 'hover:bg-BMWblack hover:text-white',
    text: 'text-BMWblack',
    border: 'border border-BMWblack'
  },
  'bmw-transparent-light': {
    bg: 'bg-transparent',
    hover: 'hover:bg-white hover:text-BMWblack',
    text: 'text-white',
    border: ' border border-white'
  },
} as const

const displayStyle = buttonStyles[props.buttonStyle]

const handleClick = () => {
  const link = typeof props.buttonLink === 'string' ? props.buttonLink.trim() : ''
  if (link) {
    navigateTo(link)
  }
}
</script>

