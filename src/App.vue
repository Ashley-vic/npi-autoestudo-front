<script setup lang="ts">
import NavBar from './components/NavBar.vue';

</script>

<template>
  <v-app class="pagina">
    <NavBar/>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<style scoped>
.pagina {
  background-image: url('/src/assets/multicolored-pastel-abstract-background-light-gradient-diffused-white-purple-pink.webp');
  background-size: cover;
  background-position: center;
  min-height: 100vh; /* cobre a tela toda */
}
</style>
