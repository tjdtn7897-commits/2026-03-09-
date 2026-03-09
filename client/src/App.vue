<template>
  <div>
    <header>
      <HeaderComponent />
    </header>
    <main>
      <router-view />
    </main>
    <footer>
      <FooterComponent />
    </footer>
  </div>
</template>
<script setup>
import HeaderComponent from "./layouts/HeaderComponent.vue";
import FooterComponent from "./layouts/FooterComponent.vue";
</script>
