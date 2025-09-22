import axios from 'axios';

const API_URL = 'http://localhost:8080/api/alunos';

export interface Aluno {
  id?: number;
  nome: string;
  email: string;
  matricula: string;
  idade: number;
  curso: string;
}

export default {
  listar() {
    return axios.get<Aluno[]>(API_URL + '/listar');
  },
  criar(aluno: Aluno) {
    return axios.post<Aluno>(API_URL + '/adicionar', aluno);
  },
  deletar(id: number) {
    return axios.delete(`${API_URL + '/deletar'}/${id}`);
  },
  atualizar(id: number, aluno: Aluno) {
    return axios.patch(`${API_URL + '/atualizar'}/${id}`, aluno);
  }
}
