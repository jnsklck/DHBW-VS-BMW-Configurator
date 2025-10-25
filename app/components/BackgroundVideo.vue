<template>
  <div class="global-max-width yt-section">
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