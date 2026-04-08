<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useCartStore } from '@/stores/cart.store'

const authStore = useAuthStore()
const cartStore = useCartStore()
</script>

<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <RouterLink to="/" class="text-xl font-bold text-indigo-600">Vue Shop</RouterLink>
      
      <div class="flex items-center gap-6">
        <RouterLink to="/products" class="text-slate-600 hover:text-indigo-600 transition">Products</RouterLink>
        
        <RouterLink to="/cart" class="relative text-slate-600 hover:text-indigo-600 transition">
          Cart
          <span v-if="cartStore.itemCount > 0" 
                class="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            {{ cartStore.itemCount }}
          </span>
        </RouterLink>

        <template v-if="authStore.isLoggedIn">
          <RouterLink to="/profile" class="text-slate-600 hover:text-indigo-600 transition">Profile</RouterLink>
          <button @click="authStore.logout" class="text-slate-600 hover:text-red-600 transition">Logout</button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="text-indigo-600 font-semibold">Login</RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>
