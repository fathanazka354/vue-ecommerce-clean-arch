<script setup lang="ts">
import { useApi } from '@/composables'
import { ref, onMounted } from 'vue'
import { formatPrice, formatDate } from '@/utils/helpers'

const { api } = useApi()
const orders  = ref<any[]>([])
const isLoading = ref(true)

onMounted(async () => {
  const result = await api.orders.getOrders()
  if (result.ok) orders.value = result.data
  isLoading.value = false
})
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-8">
    <h1 class="text-3xl font-black">My Orders</h1>

    <div v-if="isLoading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="h-32 bg-slate-200 animate-pulse rounded-2xl"></div>
    </div>

    <div v-else-if="orders.length > 0" class="space-y-6">
      <div v-for="order in orders" :key="order.id" 
           class="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 flex flex-col md:flex-row justify-between gap-6">
        <div class="space-y-2">
          <div class="flex items-center gap-3">
            <span class="text-xs font-black text-slate-400 uppercase tracking-widest">Order #{{ order.id.slice(0, 8) }}</span>
            <span class="px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider" 
                  :class="order.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'">
              {{ order.status }}
            </span>
          </div>
          <p class="text-sm text-slate-500">Placed on {{ formatDate(order.createdAt) }}</p>
          <div class="flex gap-2 mt-4">
            <div v-for="item in order.items" :key="item.id" class="w-12 h-12 rounded-lg overflow-hidden border border-slate-100">
              <img :src="item.product.thumbnail" class="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div class="flex md:flex-col justify-between md:text-right">
          <p class="text-xs text-slate-400">Total Amount</p>
          <p class="text-xl font-black text-indigo-600">{{ formatPrice(order.total) }}</p>
          <button class="mt-4 text-xs font-bold text-slate-600 hover:text-indigo-600 transition">View Details</button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-20 bg-white rounded-3xl">
      <p class="text-slate-400 mb-6">You haven't placed any orders yet.</p>
      <RouterLink to="/products" class="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
        Start Shopping
      </RouterLink>
    </div>
  </div>
</template>
