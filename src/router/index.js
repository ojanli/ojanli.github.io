import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/views/HomeView.vue'
import Landing from '@/views/LandingView.vue'
import MyLifeView from '@/projects/mylife/views/MyLifeView.vue'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: Landing,
    meta: { title: 'Projects' },
  },
  {
    path: '/tms',
    redirect: '/dashboard',
  },
  {
    path: '/mylife',
    name: 'mylife',
    component: MyLifeView,
    meta: { title: 'MyLife' },
  },
  {
    // Document title tag
    // We combine it with defaultDocumentTitle set in `src/main.js` on router.afterEach hook
    meta: {
      title: 'TMS',
      breadcrumb: [],
    },
    path: '/dashboard',
    name: 'dashboard',
    component: Home,
  },
  {
    meta: {
      title: 'Tables',
      breadcrumb: ['جداول'],
    },
    path: '/tables',
    name: 'tables',
    component: () => import('@/views/TablesView.vue'),
  },
  {
    meta: {
      title: 'Forms',
      breadcrumb: ['فرم‌ها'],
    },
    path: '/forms',
    name: 'forms',
    component: () => import('@/views/FormsView.vue'),
  },
  {
    meta: {
      title: 'Profile',
      breadcrumb: ['پروفایل'],
    },
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
  },
  {
    meta: {
      title: 'Ui',
      breadcrumb: ['رابط کاربری'],
    },
    path: '/ui',
    name: 'ui',
    component: () => import('@/views/UiView.vue'),
  },
  {
    meta: {
      title: 'Responsive layout',
      breadcrumb: ['نمایش واکنش‌گرا'],
    },
    path: '/responsive',
    name: 'responsive',
    component: () => import('@/views/ResponsiveView.vue'),
  },
  {
    meta: {
      title: 'Login',
      breadcrumb: ['ورود'],
    },
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
  },
  {
    meta: {
      title: 'Error',
      breadcrumb: ['خطا'],
    },
    path: '/error',
    name: 'error',
    component: () => import('@/views/ErrorView.vue'),
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

export default router
