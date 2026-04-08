<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  orderId: string
}>()
</script>

<template>
  <div class="max-w-md mx-auto text-center py-20 space-y-8">
    <div class="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mx-auto shadow-lg shadow-green-100 animate-bounce">
      ✓
    </div>
    
    <div class="space-y-2">
      <h1 class="text-3xl font-black text-slate-900">Order Successful!</h1>
      <p class="text-slate-500">Thank you for your purchase. Your order <span class="font-bold text-slate-900">#{{ orderId.slice(0, 8) }}</span> has been placed.</p>
    </div>

    <div class="pt-8 flex flex-col gap-4">
      <RouterLink to="/orders" 
                  class="bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
        View Order History
      </RouterLink>
      <RouterLink to="/" 
                  class="text-indigo-600 font-bold py-4 hover:bg-indigo-50 rounded-xl transition">
        Continue Shopping
      </RouterLink>
    </div>
  </div>
</template>
