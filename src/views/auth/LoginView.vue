<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { useRouter } from 'vue-router'
import BaseInput from '@/components/ui/BaseInput.vue'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  const success = await authStore.login(email.value, password.value)
  if (success) {
    router.push('/')
  }
}
</script>

<template>
  <div class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm">
    <h1 class="text-2xl font-black mb-8">Login to Vue Shop</h1>
    
    <form @submit.prevent="handleLogin" class="space-y-6">
      <BaseInput
        v-model="email"
        label="Email Address"
        type="email"
        placeholder="Enter your email"
        required
        autocomplete="email"
      />

      <BaseInput
        v-model="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        required
        autocomplete="current-password"
      />

      <button type="submit" :disabled="authStore.isLoading"
              class="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-600 transition-all active:scale-95 shadow-xl shadow-slate-100 disabled:bg-slate-200">
        {{ authStore.isLoading ? 'Logging in...' : 'Sign In' }}
      </button>

      <div class="text-center text-sm text-slate-500">
        Don't have an account? 
        <RouterLink to="/register" class="text-indigo-600 font-bold">Sign Up</RouterLink>
      </div>
    </form>
  </div>
</template>
