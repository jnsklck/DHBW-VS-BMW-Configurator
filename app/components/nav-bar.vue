<template>
  <UContainer class="navbar-wrapper" :class="{ 'dropdown-open': activeDropdown }">
    <nav class="global-navigation-bar nav-max-width">
      <ul class="nav-list">
        <li id="BMW-logo-nav-bar-item" class="nav-item">
          <NuxtLink to="/" aria-label="BMW Homepage">
            <img
                v-if="!activeDropdown"
                src="https://www.bmw.de/content/dam/bmw/common/images/logo-icons/BMW/BMW_White_Logo.svg.asset.1670245093434.svg"
                alt="BMW Logo"
                class="bmw-logo"
            />
            <img
                v-else
                src="https://www.bmw.de/content/dam/bmw/common/images/logo-icons/BMW/BMW_Grey-Colour_RGB.svg.asset.1756199978277.svg"
                alt="BMW Logo"
                class="bmw-logo"
            />
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink to="/modelle" id="first-nav-item" class="nav-bar-font">Alle Modelle & Konfigurator
          </NuxtLink>
        </li>
        <li class="nav-item dropdown-item">
          <button @click="toggleDropdown('electric')" class="nav-bar-font dropdown-button"
                  :style="{ color: activeDropdown === 'electric' ? 'rgb(28, 105, 212)' : '' }">
            Elektrofahrzeuge

            <UIcon
                :name="activeDropdown === 'electric' ? 'lineicons:chevron-up' : 'lineicons:chevron-down'"
                :size="24"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
                :style="{ color: activeDropdown === 'electric' ? 'rgb(28, 105, 212)' : '' }"
            />
          </button>
        </li>
        <li class="nav-item dropdown-item">
          <button @click="toggleDropdown('shop')" class=" nav-bar-font dropdown-button"
                  :style="{ color: activeDropdown === 'shop' ? 'rgb(28, 105, 212)' : '' }">
            Online-Kaufen
            <UIcon
                :name="activeDropdown === 'shop' ? 'lineicons:chevron-up' : 'lineicons:chevron-down'"
                :size="24"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
                :style="{ color: activeDropdown === 'shop' ? 'rgb(28, 105, 212)' : '' }"
            />
          </button>
        </li>
        <li class="nav-item dropdown-item">
          <button @click="toggleDropdown('more')" class="nav-bar-font dropdown-button"
                  :style="{ color: activeDropdown === 'more' ? 'rgb(28, 105, 212)' : '' }">
            Mehr BMW
            <UIcon
                :name="activeDropdown === 'more' ? 'lineicons:chevron-up' : 'lineicons:chevron-down'"
                :size="24"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
                :style="{ color: activeDropdown === 'more' ? 'rgb(28, 105, 212)' : '' }"
            />
          </button>
        </li>
      </ul>
      <ul class="nav-list nav-list-right">
        <li class="nav-item">
          <NuxtLink to="https://customer.bmwgroup.com/oneid/#/login?client=bmwwebcom&country=DE&language=de&brand=bmw&scope=svds%20remote_services%20vehicle_data%20authenticate_user%20smacc%20fupo%20cesim%20perseus%20gcdm%3Acil%3Acardata%3Acreate%20gcdm%3Acil%3Acardata%3Adelete%20gcdm%3Acil%3Acardata%3Aread%20gcdm%3Acil%3Acardata%3Aupdate&response_type=code&redirect_uri=https%3A%2F%2Fwww.bmw.de%2Fstatic%2Flogin%2Ftoken-handler&state=eyJyZXR1cm5VUkwiOiJodHRwczovL3d3dy5ibXcuZGUvZGUvaG9tZS5odG1sP2ZseW91dD1vcGVuIiwiZGF0YSI6eyJsYW5ndWFnZSI6ImRlIiwiY291bnRyeSI6IkRFIiwiYnJhbmQiOiJibXcifX0%3D&epaas_consenttoken=19a1839649aa7b5a2a24fb1376b000000030ZGVfREV8ZHMyfmJtdy1kZQ" aria-label="My BMW"
                    class="nav-icon-link">
            <UIcon
                name="lineicons:user-4"
                :size="20"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
            />
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink to="https://www.bmw.de/de/shop/ls/cart/digital-services" aria-label="BMW Warenkorb"
                    class="nav-icon-link">
            <UIcon
                name="lineicons:cart-1"
                :size="20"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
            />
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink
              to="https://customer.bmwgroup.com/oneid/#/login?client=bmwwebcom&country=DE&language=de&brand=bmw&scope=svds%20remote_services%20vehicle_data%20authenticate_user%20smacc%20fupo%20cesim%20perseus&response_type=code&redirect_uri=https%3A%2F%2Fwww.bmw.de%2Fstatic%2Flogin%2Ftoken-handler&state=eyJyZXR1cm5VUkwiOiJodHRwczovL3d3dy5ibXcuZGUvZGUtZGUvbXlibXcvZ2FyYWdlL3dpc2hsaXN0IiwiZGF0YSI6eyJsYW5ndWFnZSI6ImRlIiwiY291bnRyeSI6ImRlIiwiYnJhbmQiOiJibXcifX0="
              aria-label="BWM ID Anmeldung"
              class="nav-icon-link">
            <UIcon
                name="lineicons:heart"
                :size="20"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
            />
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink to="https://www.bmw.de/de/fastlane/bmw-partner.html" aria-label="BWM Händlerübersicht"
                    class="nav-icon-link">
            <UIcon
                name="lineicons:map-marker-5"
                :size="20"
                :class="activeDropdown ? 'icon-dark' : 'icon-light'"
            />
          </NuxtLink>
        </li>
      </ul>
    </nav>
    <div class="global-navigation-bar-border-wrapper nav-max-width">
      <div class="global-navigation-bar-border"/>
    </div>
  </UContainer>

  <Transition name="dropdown-fade">
    <div v-if="activeDropdown" class="dropdown-overlay" @click="activeDropdown = null">
      <div class="dropdown-content-wrapper" @click.stop>
        <div class="dropdown-content nav-max-width">
          <!-- Elektrofahrzeuge Dropdown -->
          <div v-if="activeDropdown === 'electric'" class="dropdown-grid">
            <div class="dropdown-section">
              <h3 class="dropdown-title">Elektrofahrzeuge</h3>
              <NuxtLink to="https://www.bmw.de/de/elektroauto.html" class="dropdown-link">BMW Elektroautos</NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/gebrauchte-elektroautos.html" class="dropdown-link">BMW
                gebrauchte Elektroautos
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/elektroautos-vorteile.html" class="dropdown-link">Vorteile
                von Elektroautos
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/elektroauto-kosten.html" class="dropdown-link">Die Kosten
                eines Elektroautos
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/plug-in-hybrid.html" class="dropdown-link">BMW
                Plug-in-Hybrid
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/mehr-bmw/neue-klasse.html" class="dropdown-link">Die Neue Klasse
              </NuxtLink>
            </div>
            <div class="dropdown-section">
              <h3 class="dropdown-title">Elektroauto laden und Reichweite</h3>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/home-charging.html" class="dropdown-link">Zuhause Laden
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/public-charging.html" class="dropdown-link">Öffentliches
                Laden
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/batterie-technologie.html" class="dropdown-link">
                E-Auto-Batterie und E-Motor
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/elektroauto-reichweite.html" class="dropdown-link">Die
                Reichweite von Elektroautos
              </NuxtLink>
              <NuxtLink to="https://www.bmw.de/de/elektroauto/kundenerfahrungen.html" class="dropdown-link">
                Ladeerfahrungen
              </NuxtLink>
            </div>
            <div class="dropdown-section">
              <h3 class="dropdown-title">Informationen</h3>
              <NuxtLink to="/elektro/reichweite" class="dropdown-link">Reichweite</NuxtLink>
              <NuxtLink to="/elektro/vorteile" class="dropdown-link">Vorteile</NuxtLink>
              <NuxtLink to="/elektro/foerderung" class="dropdown-link">Förderung</NuxtLink>
            </div>
          </div>

          <!-- Online-Kaufen Dropdown -->
          <div v-if="activeDropdown === 'shop'" class="dropdown-grid">
            <div class="dropdown-section">
              <h3 class="dropdown-title">Fahrzeuge kaufen</h3>
              <NuxtLink to="/shop/neuwagen" class="dropdown-link">Neuwagen</NuxtLink>
              <NuxtLink to="/shop/gebrauchtwagen" class="dropdown-link">Gebrauchtwagen</NuxtLink>
              <NuxtLink to="/shop/konfigurator" class="dropdown-link">Konfigurator</NuxtLink>
            </div>
            <div class="dropdown-section">
              <h3 class="dropdown-title">Services</h3>
              <NuxtLink to="/shop/finanzierung" class="dropdown-link">Finanzierung</NuxtLink>
              <NuxtLink to="/shop/leasing" class="dropdown-link">Leasing</NuxtLink>
              <NuxtLink to="/shop/inzahlungnahme" class="dropdown-link">Inzahlungnahme</NuxtLink>
            </div>
            <div class="dropdown-section">
              <h3 class="dropdown-title">Zubehör</h3>
              <NuxtLink to="/shop/zubehoer" class="dropdown-link">Original Zubehör</NuxtLink>
              <NuxtLink to="/shop/lifestyle" class="dropdown-link">Lifestyle</NuxtLink>
            </div>
          </div>

          <!-- Mehr BMW Dropdown -->
          <div v-if="activeDropdown === 'more'" class="dropdown-grid">
            <div class="dropdown-section">
              <h3 class="dropdown-title">Service & Support</h3>
              <NuxtLink to="/service" class="dropdown-link">Service Übersicht</NuxtLink>
              <NuxtLink to="/service/wartung" class="dropdown-link">Wartung & Reparatur</NuxtLink>
              <NuxtLink to="/service/termine" class="dropdown-link">Termin vereinbaren</NuxtLink>
            </div>
            <div class="dropdown-section">
              <h3 class="dropdown-title">BMW Welt</h3>
              <NuxtLink to="/mehr/innovation" class="dropdown-link">Innovation</NuxtLink>
              <NuxtLink to="/mehr/nachhaltigkeit" class="dropdown-link">Nachhaltigkeit</NuxtLink>
              <NuxtLink to="/mehr/motorsport" class="dropdown-link">BMW Motorsport</NuxtLink>
            </div>
            <div class="dropdown-section">
              <h3 class="dropdown-title">Kontakt</h3>
              <NuxtLink to="/kontakt/haendler" class="dropdown-link">Händler finden</NuxtLink>
              <NuxtLink to="/kontakt/kundenservice" class="dropdown-link">Kundenservice</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>

</template>


<script setup lang="ts">

const activeDropdown = ref<string | null>(null)

const toggleDropdown = (dropdown: string) => {
  if (activeDropdown.value === dropdown) {
    activeDropdown.value = null
  } else {
    activeDropdown.value = dropdown
  }
}

onMounted(() => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      activeDropdown.value = null
    }
  })
})

</script>

<style scoped>

/* Sets width and centers navbar */
.nav-max-width {
  max-width: 1728px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Navbar Wrapper für Hintergrund */
.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: transparent;
  transition: background-color 0.3s ease;
  z-index: 100;
}

/* changes the background color of the navbar (max page width) when the dropdown is open */
.navbar-wrapper.dropdown-open {
  background-color: #ffffff;
}

/* sets height and layout of the navbar */
.global-navigation-bar {
  height: 84px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Layout for the 4 buttons on the left side of the navbar */
.nav-list {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0;
  height: 100%;
}

/* Layout for the 4 buttons on the right side of the navbar */
.nav-list-right {
  gap: 0;
}

/* Specific padding for the first nav item bc it is not a button */
#first-nav-item {
  padding: 0 6px 0 8px !important;
  text-decoration: none;
}

/* ensures right icons and first link are correctly vertically centered to the other elements */
.nav-item {
  display: flex;
  align-items: center;
  position: relative;
  height: 100%;
  padding: 0 12px;
}

/* ensures the chevron icon is directly next to the text */
.nav-item:first-child {
  padding-left: 0;
}

/* Style Blue underline */
.nav-item::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
  background-color: var(--color-BMW);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

/* Blue underline on hover */
.nav-item:hover::after {
  transform: scaleX(1);
}

/* Ensures the BMW logo is not underlines on hover */
#BMW-logo-nav-bar-item:hover::after {
  transform: scaleX(0);
}

/* Change Text color when hovering over text */
.nav-item:hover .nav-bar-font {
  color: var(--color-BMW) !important;
}

/* Change Icon color when hovering over icons */
.nav-item:hover .icon-light,
.nav-item:hover .icon-dark {
  color: var(--color-BMW) !important;
}

/* BMW logo styling and transition to dark logo */
.bmw-logo {
  height: 52px;
  width: auto;
  display: block;
  transition: opacity 0.2s ease;
  cursor: pointer;
  pointer-events: auto;
}

/* styling for the wrapper of the thin line below the navbar */
.global-navigation-bar-border-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  box-sizing: border-box;
}

/* styling for the thin line below the navbar and transition do dark line */
.global-navigation-bar-border {
  height: 1px;
  width: 100%;
  background-color: #ffffff;
  transition: background-color 0.3s ease;
}

/* ensures the navbar, thin line and dropdown menus appear in front of the video */
.global-navigation-bar, .global-navigation-bar-border-wrapper {
  position: relative;
  z-index: 100;
}

/* sets color of the thin line to dark grey when dropdown is open */
.navbar-wrapper.dropdown-open .global-navigation-bar-border {
  background-color: #666666;
}

/* text styling for navbar buttons */
.nav-bar-font {
  font-family: "bmwTypeNextWeb", "Arial", "Helvetica", "Roboto", sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 26px;
  color: #ffffff;
  transition: color 0.3s ease;
}

/* changes font color to dark grey when dropdown is open */
.navbar-wrapper.dropdown-open .nav-bar-font {
  color: #666666;
}

/* ensures propper spacing between icons on the right */
.nav-icon-link {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* aligns chevrons and removes all button effects */
.dropdown-button {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  height: 100%;
  outline: none !important;
  box-shadow: none !important;
}

/* Icons light Version */
.icon-light {
  color: #ffffff;
  transition: color 0.3s ease;
}

/* Icons dark Version */
.icon-dark {
  color: var(--color-BMWblack);
  transition: color 0.3s ease;
}

/* Ensures correct position of dropdown menu, z-index and darker background color when dropdown is open */
.dropdown-overlay {
  position: fixed;
  top: 85px;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 99;
  overflow-y: auto;
}


/* ensures correct color of dropdown menu */
.dropdown-content-wrapper {
  width: 100%;
  background-color: #ffffff;
}

/* Adds padding to the dropdown */
.dropdown-content {
  margin: 0 auto;
  padding: 80px 12px;
}

/* Adds grid for the dropdown sections */
.dropdown-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 48px;
}

/* Adds column in the dropdown */
.dropdown-section {
  display: flex;
  flex-direction: column;
}

/* Font styling for the headers in the dropdown */
.dropdown-title {
  font-family: "bmwTypeNextWeb", "Arial", "Helvetica", "Roboto", sans-serif;
  font-weight: 300;
  font-size: 25px;
  line-height: 38px;
  color: var(--color-BMWblack);
  margin: 0 0 32px 0;
}

/* Font styling for the links in the dropdown */
.dropdown-link {
  display: block;
  color: var(--color-BMWblack);
  text-decoration: none;
  font-family: "bmwTypeNextWeb", "Arial", "Helvetica", "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 300;
  line-height: 26px;
  margin: 0 0 12px 0;
  transition: color 0.2s, transform 0.2s;
}

/* Sliding animation for the links in the dropdown on hover */
.dropdown-link:hover {
  color: var(--color-BMW);
  transform: translateX(4px);
}

/* DO NOT REMOVE Transition Animation DO NOT REMOVE */
.dropdown-fade-enter-active, .dropdown-fade-leave-active {
  transition: opacity 0.3s ease;
}

/* DO NOT REMOVE Transition Animation DO NOT REMOVE */
.dropdown-fade-enter-from, .dropdown-fade-leave-to {
  opacity: 0;
}

/* Animation for the dropdown OPENING */
.dropdown-fade-enter-active .dropdown-content-wrapper {
  animation: slideDown 0.3s ease;
}

/* Animation for the dropdown OPENING */
@keyframes slideDown {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .dropdown-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>