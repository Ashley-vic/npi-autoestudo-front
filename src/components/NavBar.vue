<template>
    <v-app-bar color="deep-purple accent-4" dark>
      <v-toolbar-title style="font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif; font-size: xx-large;">Nexus</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn text @click="irPara('home')">
       <v-icon style="font-size: large;" class="d-flex mr-1" left>mdi-home</v-icon>Home
      </v-btn>
      <v-btn text @click="irPara('alunos')">
        <v-icon>mdi-menu-right</v-icon> Alunos
      </v-btn>
      <v-btn text @click="irPara('cursos')">
       <v-icon>mdi-menu-right</v-icon> Cursos
      </v-btn>
    </v-app-bar>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import '@mdi/font/css/materialdesignicons.css'

export default defineComponent({
  setup() {
    const router = useRouter()

    const irPara = (rota: string) => {
      router.push({ name: rota })
    }

    return { irPara }
  },
})
</script>

<style scoped>
</style>
