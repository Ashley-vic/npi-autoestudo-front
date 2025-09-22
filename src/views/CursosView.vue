<template>
  <v-container>
    <v-card>
      <v-card-title class="d-flex align-center mr-9 mt-2">
        <td style="font-size: larger;">Gerenciar Cursos</td>
        <v-spacer></v-spacer>
        <v-btn style="color:beige; background-color: mediumslateblue;" @click="abrirNovo">Novo Curso</v-btn>
      </v-card-title>

      <v-data-table hide-default-footer style="border-radius: 100%;">
        <thead>
          <tr>
            <th style="font-weight: bold;">Nome</th>
            <th style="font-weight: bold;">Descrição</th>
            <th style="font-weight: bold;">Duração (Horas)</th>
            <th style="font-weight: bold;"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cursos" :key="item.id">
            <td>{{ item.nome }}</td>
            <td>{{ item.descricao }}</td>
            <td class="d-flex justify-content-center align-items-center">{{ item.duracaoHoras }}</td>
            <td>
              <v-btn icon style="background-color: mediumslateblue; color: beige;" @click="editar(item)" size="40px">
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
              <v-btn icon style="background-color: lightcoral; color: beige;" @click="remover(item.id)" class="ms-5" size="40px">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-data-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="600px">
      <v-card>
        <v-card-text>
          <CursoForm :cursoEdit="cursoSelecionado" @salvo="onSalvo" @cancelar="dialog = false" />
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import cursoService, { type Curso } from '@/services/cursoService'
import CursoForm from '@/components/CursoForm.vue'
import '@mdi/font/css/materialdesignicons.css'

export default defineComponent({
  components: { CursoForm },
  setup() {
    const cursos = ref<Curso[]>([])
    const dialog = ref(false)
    const cursoSelecionado = ref<Curso | null>(null)

    const carregar = async () => {
      const res = await cursoService.listar()
      cursos.value = res.data
    }

    const abrirNovo = () => {
      cursoSelecionado.value = null
      dialog.value = true
    }

    const editar = (c: Curso) => {
      cursoSelecionado.value = { ...c }
      dialog.value = true
    }

    const remover = async (id?: number) => {
      if (!id) return
      if (!confirm('Confirma exclusão do curso?')) return
      await cursoService.deletar(id)
      await carregar()
    }

    const onSalvo = async () => {
      dialog.value = false
      await carregar()
    }

    onMounted(carregar)

    return {
      cursos,
      dialog,
      cursoSelecionado,
      abrirNovo,
      editar,
      remover,
      onSalvo,
    }
  },
})
</script>
