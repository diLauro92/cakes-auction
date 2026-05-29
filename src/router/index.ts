import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'auction',
      component: () => import('@/routes/auction-page/index.vue'),
    },
    {
      path: '/rules',
      name: 'rules',
      component: () => import('@/routes/rules-page/index.vue'),
    },
    {
      path: '/:slug',
      name: 'cake',
      component: () => import('@/routes/cake-page/index.vue'),
    },
  ],
  scrollBehavior() {
    return {
      top: 0,
    }
  },
})

export default router
