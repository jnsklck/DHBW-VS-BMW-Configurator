<template>
  <div
      class="flex flex-col justify-between bg-white rounded-lg shadow p-6 w-80 aspect-[2/3] border border-gray-200 relative">
    <!-- Selector Icon (optional) -->
    <div v-if="selectable" class="absolute top-4 right-4">
      <span class="block w-6 h-6 rounded-full border-2 border-gray-400"/>
    </div>

    <div>
      <h2 class="text-lg font-normal mb-2">{{ headline }}</h2>
      <div class="text-lg font-bold mb-4">{{ price }}</div>
    </div>

    <img :src="imageSrc" alt="" class="w-full h-32 object-contain mb-4">

    <p class="text-gray-600 text-sm mb-4">{{ description }}</p>

    <button class="border border-black rounded py-2 px-4 w-full text-black hover:bg-gray-50 font-medium">
      {{ buttonText }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  headline: String,
  price: String,
  imageSrc: String,
  description: String,
  buttonText: String,
  selectable: {type: Boolean, default: false}
})
</script>
