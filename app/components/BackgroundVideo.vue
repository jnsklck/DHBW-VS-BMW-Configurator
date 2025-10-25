<template>
  <div class="global-max-width yt-section">
    <div class="flex flex-col items-center md:items-start text-overlay">
      <span class="header-font text-white">Mit Hingabe gebaut.</span>
      <span class="subheader-font text-white">Erleben Sie unsere exklusiven BMW Modelle.</span>
      <button class="w-[264px] h-[52px] mt-[40px] bg-BMW text-white rounded-xs hover:bg-BMWhover transition-colors" style="cursor: pointer">
        Jetzt entdecken
      </button>
    </div>
    <div class="yt-box" aria-hidden="true">
      <iframe
          class="yt-media"
          src="https://www.youtube.com/embed/BgC1cRcp_n0?autoplay=1&loop=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3&enablejsapi=1&playlist=BgC1cRcp_n0"
          title="Background video"
          frameborder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowfullscreen
      ></iframe>
      <!-- Blockiert alle Interaktionen mit dem iframe (inkl. Hover-Overlays) -->
      <div class="yt-blocker"></div>
      <!-- Optional: dunkler Overlay für visuellen Effekt -->
      <div class="yt-overlay"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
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

.button-font {
  font-family: 'Rajdhani-Regular', sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 26px;
}

.header-font {
  font-family: 'Rajdhani-Regular', sans-serif;
  font-weight: 300;
  font-size: 60px;
  line-height: 84px;
}

.subheader-font {
  font-family: 'Rajdhani-Regular', sans-serif;
  font-weight: 300;
  font-size: 19px;
  line-height: 30px;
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