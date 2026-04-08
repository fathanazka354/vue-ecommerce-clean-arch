<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { useRouter } from 'vue-router'
import BaseInput from '@/components/ui/BaseInput.vue'

const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  name: '',
  email: '',
  password: '',
  passwordConfirmation: '',
})

const handleRegister = async () => {
  const success = await authStore.register(form.value)
  if (success) {
    router.push('/')
  }
}
</script>

<template>
  <div class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm">
    <h1 class="text-2xl font-black mb-2">Create Account</h1>
    <p class="text-slate-500 text-sm mb-8">Join Vue Shop today and start shopping.</p>
    
    <form @submit.prevent="handleRegister" class="space-y-6">
      <BaseInput
        v-model="form.name"
        label="Full Name"
        placeholder="Enter your full name"
        required
        autocomplete="name"
      />

      <BaseInput
        v-model="form.email"
        label="Email Address"
        type="email"
        placeholder="Enter your email"
        required
        autocomplete="email"
      />

      <BaseInput
        v-model="form.password"
        label="Password"
        type="password"
        placeholder="Create a password"
        required
        autocomplete="new-password"
      />

      <BaseInput
        v-model="form.passwordConfirmation"
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        required
        autocomplete="new-password"
      />

      <div v-if="authStore.error" class="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100">
        {{ authStore.error }}
      </div>

      <button type="submit" :disabled="authStore.isLoading"
              class="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-600 transition-all active:scale-95 shadow-xl shadow-slate-100 disabled:bg-slate-200">
        {{ authStore.isLoading ? 'Creating account...' : 'Sign Up' }}
      </button>

      <div class="text-center text-sm text-slate-500">
        Already have an account? 
        <RouterLink to="/login" class="text-indigo-600 font-bold">Log In</RouterLink>
      </div>
    </form>
  </div>
</template>
