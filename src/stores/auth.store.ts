import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useApi } from '../composables'
import { tokenStorage } from '../api/client'
import type { User } from '../types'

/**
 * useAuthStore — mengelola state autentikasi.
 *
 * Kenapa Setup Store (bukan Options Store)?
 * Setup store menggunakan ref/computed secara langsung —
 * identik dengan cara kerja Composition API di component.
 * Lebih mudah di-type, lebih mudah di-test, lebih fleksibel.
 *
 * Padanan di Kotlin: AuthViewModel + AuthRepository
 */
export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  const { api } = useApi()

  // ── State ────────────────────────────────────────────────
  const user     = ref<User | null>(null)
  const isLoading = ref(false)
  const error    = ref<string | null>(null)

  // ── Getters (computed) ────────────────────────────────────
  const isLoggedIn    = computed(() => !!user.value && !!tokenStorage.getAccess())
  const userInitials  = computed(() => {
    if (!user.value) return ''
    return user.value.name
      .split(' ')
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
  })

  // ── Actions ───────────────────────────────────────────────
  async function login(email: string, password: string) {
    isLoading.value = true
    error.value     = null

    const result = await api.auth.login(email, password)

    if (result.ok) {
      user.value = result.data.user
      tokenStorage.save(
        result.data.tokens.accessToken,
        result.data.tokens.refreshToken,
      )
      await router.push({ name: 'home' })
    } else {
      error.value = result.error.message
    }

    isLoading.value = false
    return result
  }

  async function register(payload: {
    name: string
    email: string
    password: string
    passwordConfirmation: string
  }) {
    isLoading.value = true
    error.value     = null

    const result = await api.auth.register(payload)

    if (result.ok) {
      user.value = result.data.user
      tokenStorage.save(
        result.data.tokens.accessToken,
        result.data.tokens.refreshToken,
      )
      await router.push({ name: 'home' })
    } else {
      error.value = result.error.message
    }

    isLoading.value = false
    return result
  }

  async function logout() {
    // Panggil API logout (invalidate token di server)
    await api.auth.logout()
    // Bersihkan state lokal
    user.value  = null
    error.value = null
    tokenStorage.clear()
    await router.push({ name: 'login' })
  }

  async function fetchProfile() {
    if (!tokenStorage.getAccess()) return

    const result = await api.auth.getProfile()
    if (result.ok) user.value = result.data
  }

  // Dipanggil saat token expired (dari event di axios interceptor)
  function handleSessionExpired() {
    user.value  = null
    error.value = null
    tokenStorage.clear()
    router.push({ name: 'login', query: { reason: 'expired' } })
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    user, isLoading, error,
    // Getters
    isLoggedIn, userInitials,
    // Actions
    login, register, logout, fetchProfile,
    handleSessionExpired, clearError,
  }
})
