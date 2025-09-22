import axios from 'axios';

const API_URL = 'http://localhost:8080/api/cursos';

export interface Curso {
  id?: number;
  nome: string;
  descricao?: string;
  duracaoHoras: number;
}

export default {

  listar() {
    return axios.get<Curso[]>(API_URL + '/listar');
  },

  criar(curso: Curso) {
    return axios.post<Curso>(API_URL + '/adicionar', curso);
  },

  atualizar(id: number, curso: Curso) {
    return axios.patch<Curso>(`${API_URL + '/atualizar'}/${id}`, curso);
  },

  deletar(id: number) {
    return axios.delete(`${API_URL + '/deletar'}/${id}`);
  }
};
