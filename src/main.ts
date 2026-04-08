import { createApp } from 'vue'
import { createPinia }  from 'pinia'
import './assets/main.css'
import App from './App.vue'
import router from './router'
import { createApiClient }  from './api/client'
import {
  createProductApi,
  createCartApi,
  createOrderApi,
  createAuthApi,
  type AppApi,
} from './api/endpoints'
import { API_KEY } from './composables'
import { useAuthStore } from './stores/auth.store'
import { useCartStore  } from './stores/cart.store'

// ── Bootstrap ─────────────────────────────────────────────────
async function bootstrap() {
  const app   = createApp(App)
  const pinia = createPinia()

  app.use(pinia)
  app.use(router)

  // ── Dependency Injection — API ────────────────────────────
  // Satu Axios instance untuk seluruh app
  const axiosClient = createApiClient(
    import.meta.env.VITE_API_BASE_URL,
    import.meta.env.DEV,
  )

  // Buat semua API endpoint dari satu client
  const api: AppApi = {
    products: createProductApi(axiosClient),
    cart:     createCartApi(axiosClient),
    orders:   createOrderApi(axiosClient),
    auth:     createAuthApi(axiosClient),
  }

  // Provide API ke seluruh app via injection key
  // Composable useApi() akan inject ini
  app.provide(API_KEY, api)

  // ── Event listener untuk session expired ─────────────────
  // Dipanggil dari Axios interceptor ketika refresh token gagal
  window.addEventListener('auth:session-expired', () => {
    const authStore = useAuthStore()
    authStore.handleSessionExpired()
  })

  // ── Inisialisasi cart dari localStorage ───────────────────
  const cartStore = useCartStore()
  cartStore.loadFromStorage()

  // ── Mount app ────────────────────────────────────────────
  app.mount('#app')
}

bootstrap()
