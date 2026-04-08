import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

/**
 * Router dengan lazy-loading — setiap route di-import hanya saat diakses.
 * Ini mengurangi initial bundle size secara signifikan.
 */
const routes: RouteRecordRaw[] = [
  // ── Public routes ─────────────────────────────────────────
  {
    path: '/',
    name: 'home',
    component: () => import('../views/home/HomeView.vue'),
    meta: { title: 'Beranda' },
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('../views/product/ProductListView.vue'),
    meta: { title: 'Produk' },
  },
  {
    path: '/products/:slug',
    name: 'product-detail',
    component: () => import('../views/product/ProductDetailView.vue'),
    meta: { title: 'Detail Produk' },
    props: true,
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('../views/cart/CartView.vue'),
    meta: { title: 'Keranjang' },
  },

  // ── Auth routes ───────────────────────────────────────────
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/auth/LoginView.vue'),
    meta: { title: 'Login', guestOnly: true, layout: 'auth' },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/auth/RegisterView.vue'),
    meta: { title: 'Daftar', guestOnly: true, layout: 'auth' },
  },

  // ── Protected routes ──────────────────────────────────────
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('../views/checkout/CheckoutView.vue'),
    meta: { title: 'Checkout', requiresAuth: true },
  },
  {
    path: '/orders',
    name: 'orders',
    component: () => import('../views/checkout/OrderListView.vue'),
    meta: { title: 'Pesanan Saya', requiresAuth: true, layout: 'account' },
  },
  {
    path: '/orders/:orderId/success',
    name: 'order-success',
    component: () => import('../views/checkout/OrderSuccessView.vue'),
    meta: { title: 'Pesanan Berhasil', requiresAuth: true },
    props: true,
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/auth/ProfileView.vue'),
    meta: { title: 'Profil', requiresAuth: true, layout: 'account' },
  },

  // ── 404 ───────────────────────────────────────────────────
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: '404 - Halaman Tidak Ditemukan' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Scroll ke atas setiap navigasi
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash)       return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

// ── Navigation guards ─────────────────────────────────────────
// Dijalankan sebelum setiap navigasi
router.beforeEach(async (to, _from) => {
  // Lazy-load auth store — hanya setelah Pinia tersedia
  const authStore = useAuthStore()

  // Set judul halaman
  document.title = `${to.meta.title as string} | Vue Shop`

  // Fetch profil user kalau ada token tapi belum ada user data
  if (!authStore.user && !authStore.isLoggedIn) {
    await authStore.fetchProfile()
  }

  // Route yang hanya untuk guest (login, register)
  if (to.meta.guestOnly && authStore.isLoggedIn) {
    return { name: 'home' }
  }

  // Route yang butuh login
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return {
      name:  'login',
      query: { redirect: to.fullPath },
    }
  }
})

export default router
