<script setup lang="ts">
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-8">
    <h1 class="text-3xl font-black">My Profile</h1>

    <div v-if="authStore.user" class="bg-white p-8 rounded-2xl shadow-sm space-y-8">
      <!-- User Info Header -->
      <div class="flex items-center gap-6">
        <div class="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-3xl font-black">
          {{ authStore.userInitials }}
        </div>
        <div>
          <h2 class="text-xl font-bold">{{ authStore.user.name }}</h2>
          <p class="text-slate-500">{{ authStore.user.email }}</p>
        </div>
      </div>

      <!-- Settings List -->
      <div class="space-y-4 pt-8 border-t border-slate-100">
        <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition cursor-pointer">
          <div class="flex items-center gap-4">
            <span class="text-xl">📦</span>
            <div>
              <p class="font-bold text-sm">My Orders</p>
              <p class="text-xs text-slate-500">Track and view history</p>
            </div>
          </div>
          <RouterLink to="/orders" class="text-indigo-600 font-bold text-sm">View</RouterLink>
        </div>

        <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition cursor-pointer">
          <div class="flex items-center gap-4">
            <span class="text-xl">📍</span>
            <div>
              <p class="font-bold text-sm">Addresses</p>
              <p class="text-xs text-slate-500">Manage delivery locations</p>
            </div>
          </div>
        </div>

        <button @click="authStore.logout" 
                class="w-full mt-8 flex items-center justify-center gap-2 p-4 text-red-600 font-bold border-2 border-red-50 rounded-xl hover:bg-red-50 transition">
          Log Out
        </button>
      </div>
    </div>
  </div>
</template>
