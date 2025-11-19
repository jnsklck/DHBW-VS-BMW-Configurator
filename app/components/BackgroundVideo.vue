<template>
  <UContainer class="w-[1920px] yt-section">
    <div class="flex flex-col items-center md:items-start text-overlay">
      <span class="header-font text-white">Mit Hingabe gebaut.</span>
      <span class="subheader-font text-white">Entdecken Sie jetzt den brandneuen BMW iX3!</span>
      <button
          class="w-[264px] h-[52px] mt-[40px] bg-BMW text-white rounded-xs hover:bg-BMWhover transition-colors button-font"
          style="cursor: pointer">
        Jetzt konfigurieren
      </button>
    </div>
    <div aria-hidden="true" class="yt-box">
      <client-only>
        <iframe
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
            class="yt-media"
            src="https://www.youtube.com/embed/D7aVxrTejlU?autoplay=1&mute=1&loop=1&controls=0&playlist=D7aVxrTejlU"
            title="Background video"/>
      </client-only>
      <!-- Blockiert alle Interaktionen mit dem Video -->
      <div class="yt-blocker"/>
      <!-- Optional: dunkler Overlay für visuellen Effekt -->
      <div class="yt-overlay"/>
    </div>
  </UContainer>
</template>

<script lang="ts" setup>
</script>

<style scoped>

.text-overlay {
  position: absolute;
  top: 60%;
  left: 20%;
  transform: translate(-50%, -50%);
  z-index: 3;
  text-align: center;
}

.yt-section {
  margin-top: -85px;
  position: relative;
  z-index: 0;
}

.yt-box {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 8px;
}

.yt-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Unsichtbarer Blocker über dem iframe - verhindert Hover/Click */
.yt-blocker {
  position: absolute;
  inset: 0;
  z-index: 2; /* über dem iframe */
  pointer-events: auto; /* fängt alle Klicks/Hover ab */
  background: transparent;
}

/* Optionaler visueller Overlay (dahinter) */
.yt-overlay {
  position: absolute;
  inset: 0;
  z-index: 1; /* unter dem Blocker, über dem iframe */
  background: rgba(0, 0, 0, 0.25);
  pointer-events: none; /* lässt Interaktionen durch */
}
</style>