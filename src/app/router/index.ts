import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/main').then((m) => m.MainPage),
    },
    {
      path: '/history',
      name: 'history',
      component: () => import('@/pages/history').then((m) => m.HistoryPage),
    },
  ],
})
