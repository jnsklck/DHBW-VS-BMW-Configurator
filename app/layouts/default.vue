<template>
  <div>
    <header>
      <nav-bar/>
    </header>
    <UMain class="global-max-width">
      <slot/>
    </UMain>
    <footer>
      <lazy-page-footer hydrate-on-visible/>
    </footer>
  </div>
</template>

<script lang="ts" setup></script>
