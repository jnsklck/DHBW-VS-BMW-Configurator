<template>
  <nav class="global-navigation-bar container">
    <ul>
      <li><img
          src="https://www.bmw.de/content/dam/bmw/common/images/logo-icons/BMW/BMW_White_Logo.svg.asset.1670245093434.svg"
          alt="BMW Logo"
          style="height: 52px; padding-left: 12px;"
      /></li>
      <li>
        <NuxtLink to="/modelle" class="nav-text-link nav-bar-font">Alle Modelle & Konfigurator</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/elektromobilitaet" class="nav-text-link nav-bar-font">Elektrofahrzeuge<UIcon name="lineicons:chevron-down" :size="24" style="color: white; margin-left: 4px;" /></NuxtLink>
      </li>
      <li>
        <NuxtLink to="/shop" class="nav-text-link nav-bar-font">Online-Kaufen <UIcon name="lineicons:chevron-down" :size="24" style="color: white; margin-left: 4px;" /></NuxtLink>
      </li>
      <li>
        <NuxtLink to="/service" class="nav-text-link nav-bar-font">Mehr BMW <UIcon name="lineicons:chevron-down" :size="24" style="color: white; margin-left: 4px;" /></NuxtLink>
      </li>
    </ul>
    <ul>
      <li class="global-navigation-link">
        <NuxtLink to="https://www.bmw.de/de/fastlane/bmw-partner.html" aria-label="BWM Händlerübersicht">
          <UIcon name="lineicons:heart" :size="20" style="color: white"/>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="https://www.bmw.de/de/shop/ls/cart/digital-services" aria-label="BMW Warenkorb">
          <UIcon name="lineicons:cart-1" :size="20" style="color: white"/>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
            to="https://customer.bmwgroup.com/oneid/#/login?client=bmwwebcom&country=DE&language=de&brand=bmw&scope=svds%20remote_services%20vehicle_data%20authenticate_user%20smacc%20fupo%20cesim%20perseus&response_type=code&redirect_uri=https%3A%2F%2Fwww.bmw.de%2Fstatic%2Flogin%2Ftoken-handler&state=eyJyZXR1cm5VUkwiOiJodHRwczovL3d3dy5ibXcuZGUvZGUtZGUvbXlibXcvZ2FyYWdlL3dpc2hsaXN0IiwiZGF0YSI6eyJsYW5ndWFnZSI6ImRlIiwiY291bnRyeSI6ImRlIiwiYnJhbmQiOiJibXcifX0="
            aria-label="BWM ID Anmeldung">
          <UIcon name="lineicons:heart" :size="20" style="color: white"/>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="https://www.bmw.de/de/fastlane/bmw-partner.html" aria-label="BWM Händlerübersicht">
          <UIcon name="lineicons:map-marker-5" :size="20" style="color: white"/>
        </NuxtLink>
      </li>
    </ul>
  </nav>
  <div class="global-navigation-bar-border-wrapper container">
    <div class="global-navigation-bar-border" />
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>

.container {
  max-width: 1728px;
}

.global-navigation-bar {
  height: 84px;
  padding-right: 12px;
}

.global-navigation-bar-border-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  box-sizing: border-box;
}

.global-navigation-bar, .global-navigation-bar-border-wrapper {
  position: relative;
  z-index: 100;
}

.global-navigation-bar-border {
  height: 1px;
  width: 100%;
  background-color: #ffffff;
}

.nav-bar-font {
  font-family: "bmwTypeNextWeb", "Arial", "Helvetica", "Roboto", sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 26px;
  color: #ffffff;
}

.nav-text-link {
  text-decoration: none;
  padding: 0px 12px;
}
</style>