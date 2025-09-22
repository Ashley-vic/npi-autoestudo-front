<template>
  <v-container>
    <v-card class="pa-4" elevation="2">
      <v-card-title>{{ aluno.id ? 'Editar Aluno' : 'Novo Aluno' }}</v-card-title>

      <v-form ref="formRef" @submit.prevent="salvarAluno">
        <v-text-field v-model="aluno.nome" label="Nome" :rules="[rules.required]" required />

        <v-text-field
          v-model="aluno.email"
          label="Email"
          :rules="[rules.required, rules.email]"
          required
        />

        <v-text-field
          v-model="aluno.matricula"
          label="Matrícula"
          :rules="[rules.required]"
          required
        />

        <v-text-field
          v-model.number="aluno.idade"
          label="Idade"
          type="number"
          :rules="[rules.required, rules.positive]"
          required
        />

        <!-- Select de cursos -->
        <v-select
          v-model="aluno.curso"
          :items="cursos"
          item-title="nome"
          item-value="id"
          label="Curso"
          :rules="[rules.required]"
          required
        />

        <div class="d-flex mt-4">
          <v-btn type="submit" color="primary" class="me-2">
            {{ aluno.id ? 'Atualizar' : 'Cadastrar' }}
          </v-btn>
          <v-btn type="button" color="secondary" variant="outlined" @click="cancelar">
            Cancelar
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, reactive, ref, onMounted } from 'vue'
import alunoService, { type Aluno } from '@/services/alunoService'
import cursoService, { type Curso } from '@/services/cursoService'

export default defineComponent({
  props: {
    alunoEdit: {
      type: Object as () => Aluno | null,
      default: null,
    },
  },
  emits: ['salvo', 'cancelar'],
  setup(props, { emit }) {
    type FormLike = { validate?: () => Promise<boolean> | boolean }
    const formRef = ref<FormLike | null>(null)
    const aluno = reactive<Aluno>({
      id: props.alunoEdit?.id || undefined,
      nome: props.alunoEdit?.nome || '',
      email: props.alunoEdit?.email || '',
      matricula: props.alunoEdit?.matricula || '',
      idade: props.alunoEdit?.idade || 0,
      curso: props.alunoEdit?.curso || '',
    })

    const cursos = reactive<Curso[]>([])

    const rules = {
      required: (v: unknown) => (v !== null && v !== undefined && v !== '') || 'Campo obrigatório',
      email: (v: string) => /\S+@\S+\.\S+/.test(v) || 'Email inválido',
      positive: (v: number) => v > 0 || 'Deve ser maior que zero',
    }

    const carregarCursos = async () => {
      try {
        const res = await cursoService.listar()
        cursos.splice(0, cursos.length, ...res.data)
      } catch (err) {
        console.error('Erro ao carregar cursos', err)
      }
    }

    const salvarAluno = async () => {
      // validar form
      try {
        const maybeValid = formRef.value?.validate?.()
        const valid = typeof maybeValid === 'boolean' ? maybeValid : ((await maybeValid) ?? true)
        if (valid === false) return

        let res
        if (aluno.id) {
          res = await alunoService.atualizar(aluno.id, aluno)
        } else {
          res = await alunoService.criar(aluno)
        }
        const alunoSalvo = res?.data || { ...aluno }
        if (typeof alunoSalvo.idade === 'string') alunoSalvo.idade = Number(alunoSalvo.idade)
        emit('salvo', alunoSalvo)
      } catch (err) {
        console.error('Erro ao salvar aluno', err)
        alert('Erro ao salvar aluno. Veja o console para detalhes.')
      }
    }

    const cancelar = () => {
      emit('cancelar')
    }

    onMounted(carregarCursos)

    return {
      aluno,
      cursos,
      salvarAluno,
      cancelar,
      formRef,
      rules,
    } as const
  },
})
</script>
