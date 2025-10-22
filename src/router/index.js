import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HomeComponent from '../views/HomeComponent.vue'
import DynamicRoute from '../views/DynamicRoute.vue'
import PageNotFound from '../views/PageNotFound.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeComponent,
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../components/AdminDashboard.vue')
    },
    {
      path: '/dynamic',
      name: 'dynamicRoute',
      component: DynamicRoute,
    },
    {
      path: '/:catchAll(.*)',
      component: PageNotFound,
    },
  ],
})

export default router
