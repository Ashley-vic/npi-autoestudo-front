<template>
  <v-container>
    <v-card>
      <v-card-title class="d-flex align-center mt-2">
        <td style="font-size: larger;">Gerenciar Alunos</td>
        <v-spacer></v-spacer>
        <v-btn class="mr-9" style="color:beige; background-color: mediumslateblue;" @click="abrirNovo">Novo Aluno</v-btn>
      </v-card-title>

      <v-data-table hide-default-footer>
        <thead>
          <tr>
            <th style="font-weight: bold;">Nome</th>
            <th style="font-weight: bold;">Email</th>
            <th style="font-weight: bold;">Matrícula</th>
            <th style="font-weight: bold;">Curso</th>
            <th style="font-weight: bold;"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in alunos" :key="item.id">
            <td>{{ item.nome }}</td>
            <td>{{ item.email }}</td>
            <td>{{ item.matricula }}</td>
            <td>{{ item.curso }}</td>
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
          <AlunoForm :alunoEdit="alunoSelecionado" @salvo="onSalvo" @cancelar="dialog = false" />
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import alunoService, { type Aluno } from '@/services/alunoService'
import AlunoForm from '@/components/AlunoForm.vue'
import '@mdi/font/css/materialdesignicons.css'

export default defineComponent({
  components: { AlunoForm },
  setup() {
    const alunos = ref<Aluno[]>([])
    const dialog = ref(false)
    const alunoSelecionado = ref<Aluno | null>(null)

    const headers = [
      { text: 'Nome', value: 'nome' },
      { text: 'Email', value: 'email' },
      { text: 'Matrícula', value: 'matricula' },
      { text: 'Curso', value: 'curso' },
      { text: 'Ações', value: 'acao', sortable: false },
    ]

    const carregar = async () => {
      const res = await alunoService.listar()
      alunos.value = res.data
    }

    const abrirNovo = () => {
      alunoSelecionado.value = null
      dialog.value = true
    }

    const editar = (a: Aluno) => {
      alunoSelecionado.value = { ...a }
      dialog.value = true
    }

    const remover = async (id?: number) => {
      if (!id) return
      if (!confirm('Confirma exclusão?')) return
      await alunoService.deletar(id)
      await carregar()
    }

    const onSalvo = async () => {
      dialog.value = false
      await carregar()
    }

    onMounted(carregar)

    return {
      alunos,
      headers,
      dialog,
      alunoSelecionado,
      abrirNovo,
      editar,
      remover,
      onSalvo,
    }
  },
})
</script>
