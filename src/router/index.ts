import { createRouter, createWebHistory } from 'vue-router'
import DashboardViews from '../DashboardViews.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: DashboardViews,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/About/AboutView.vue'),
    },
    {
      path: '/collections',
      name: 'collections',
      component: () => import('../views/Collections/CollectionsViews.vue'),
    },
    {
      path: '/collections/:id',
      name: 'collection-detail',
      component: () => import('../views/Collections/CollectionDetailView.vue'),
    },
    {
      path: '/accessories',
      name: 'accessories',
      component: () => import('../views/Accessories/AccessoriesView.vue'),
    },
    {
      path: '/accessories/:id',
      name: 'accessory-detail',
      component: () => import('../views/Accessories/AccessoryDetailView.vue'),
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/Blog/BlogListView.vue'),
    },
    {
      path: '/blog/:id',
      name: 'blog-detail',
      component: () => import('../views/Blog/BlogDetailView.vue'),
    },
  ],
})

export default router
