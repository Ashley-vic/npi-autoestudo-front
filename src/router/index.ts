import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/alunos',
      name: 'alunos',
      component: () => import('../views/AlunosView.vue'),
    },
    {
      path: '/cursos',
      name: 'cursos',
      component: () => import('../views/CursosView.vue'), 
    }

  ],
})

export default router
