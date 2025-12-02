import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  {
    path: '/',
    name: 'AllStudents',
    component: Dashboard,
    props: { filter: 'all' },
  },
  {
    path: '/under-21',
    name: 'Under21Students',
    component: Dashboard,
    props: { filter: 'under21' },
  },
  {
    path: '/over-21',
    name: 'Over21Students',
    component: Dashboard,
    props: { filter: 'over21' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
