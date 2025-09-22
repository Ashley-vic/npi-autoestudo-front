<template>
  <v-container>
    <v-card class="pa-4" elevation="2">
      <v-card-title>{{ curso.id ? 'Editar Curso' : 'Novo Curso' }}</v-card-title>

      <v-form ref="formRef" @submit.prevent="salvarCurso">
        <!-- Nome -->
        <v-text-field
          v-model="curso.nome"
          label="Nome do Curso"
          :rules="[rules.required]"
          required
        />

        <!-- Descrição (com opções predefinidas) -->
        <v-select
          v-model="curso.descricao"
          :items="opcoesDescricao"
          label="Descrição"
          :rules="[rules.required]"
          required
        />

        <!-- Duração -->
        <v-text-field
          v-model.number="curso.duracaoHoras"
          label="Duração (horas)"
          type="number"
          :rules="[rules.required, rules.positive]"
          required
        />

        <div class="d-flex mt-4">
          <v-btn type="submit" color="primary" class="me-2">
            {{ curso.id ? 'Atualizar' : 'Cadastrar' }}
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
import { defineComponent, reactive, ref } from 'vue'
import cursoService, { type Curso } from '@/services/cursoService'

export default defineComponent({
  props: {
    cursoEdit: {
      type: Object as () => Curso | null,
      default: null,
    },
  },
  emits: ['salvo', 'cancelar'],
  setup(props, { emit }) {
    type FormLike = { validate?: () => Promise<boolean> | boolean }
    const formRef = ref<FormLike | null>(null)

    const curso = reactive<Curso>({
      id: props.cursoEdit?.id || undefined,
      nome: props.cursoEdit?.nome || '',
      descricao: props.cursoEdit?.descricao || '',
      duracaoHoras: props.cursoEdit?.duracaoHoras || 0,
    })

    const rules = {
      required: (v: unknown) =>
        (v !== null && v !== undefined && v !== '') || 'Campo obrigatório',
      positive: (v: number) => v > 0 || 'Deve ser maior que zero',
    }

    const opcoesDescricao = [
      'Bacharelado',
      'Tecnólogo',
      'Graduação',
      'Mestrado',
      'Doutorado',
      'Especialização',
    ]

    const salvarCurso = async () => {
      try {
        const maybeValid = formRef.value?.validate?.()
        const valid =
          typeof maybeValid === 'boolean' ? maybeValid : (await maybeValid) ?? true
        if (valid === false) return

        let res
        if (curso.id) {
          res = await cursoService.atualizar(curso.id, curso)
        } else {
          res = await cursoService.criar(curso)
        }
        const cursoSalvo = res || { ...curso }
        emit('salvo', cursoSalvo)
      } catch (err) {
        console.error('Erro ao salvar curso', err)
        alert('Erro ao salvar curso. Veja o console para detalhes.')
      }
    }

    const cancelar = () => {
      emit('cancelar')
    }

    return {
      curso,
      salvarCurso,
      cancelar,
      formRef,
      rules,
      opcoesDescricao,
    } as const
  },
})
</script>
