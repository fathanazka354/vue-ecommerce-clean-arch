<script setup lang="ts">
import { formatPrice } from '@/utils/helpers'

defineProps<{
  address: {
    fullName: string
    address: string
    city: string
    phone: string
  }
  paymentMethod: string
  summary: {
    subtotal: number
    discount: number
    tax: number
    shipping: number
    total: number
  }
  isProcessing: boolean
  error: string | null
}>()

defineEmits<{
  'confirm': []
  'back': []
}>()
</script>

<template>
  <div class="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
    <!-- Order Details -->
    <div class="lg:col-span-2 space-y-6">
      <!-- Shipping Info -->
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-50 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-black text-slate-900">Shipping To</h2>
          <button @click="$emit('back')" class="text-xs font-bold text-indigo-600 hover:underline">Edit</button>
        </div>
        <div class="text-sm text-slate-600 space-y-1">
          <p class="font-bold text-slate-900">{{ address.fullName }}</p>
          <p>{{ address.address }}</p>
          <p>{{ address.city }}</p>
          <p>{{ address.phone }}</p>
        </div>
      </div>

      <!-- Payment Info -->
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-50 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-black text-slate-900">Payment Method</h2>
          <button @click="$emit('back')" class="text-xs font-bold text-indigo-600 hover:underline">Edit</button>
        </div>
        <p class="text-sm font-bold text-slate-600 uppercase tracking-widest">{{ paymentMethod.replace('_', ' ') }}</p>
      </div>
    </div>

    <!-- Summary & Confirm -->
    <div class="space-y-6">
      <div class="bg-slate-900 text-white p-8 rounded-3xl shadow-xl space-y-6 sticky top-24">
        <h2 class="text-xl font-black">Order Summary</h2>
        
        <div class="space-y-4 text-sm text-slate-300">
          <div class="flex justify-between">
            <span>Subtotal</span>
            <span>{{ formatPrice(summary.subtotal) }}</span>
          </div>
          <div v-if="summary.discount > 0" class="flex justify-between text-green-400">
            <span>Discount</span>
            <span>-{{ formatPrice(summary.discount) }}</span>
          </div>
          <div class="flex justify-between">
            <span>Shipping</span>
            <span>{{ summary.shipping === 0 ? 'FREE' : formatPrice(summary.shipping) }}</span>
          </div>
          <div class="flex justify-between">
            <span>Tax (11%)</span>
            <span>{{ formatPrice(summary.tax) }}</span>
          </div>
        </div>

        <div class="pt-6 border-t border-slate-800 flex justify-between items-end">
          <span class="text-sm font-bold">Total</span>
          <span class="text-2xl font-black text-white">{{ formatPrice(summary.total) }}</span>
        </div>

        <div v-if="error" class="bg-red-500/10 text-red-400 p-4 rounded-xl text-xs">
          {{ error }}
        </div>

        <button @click="$emit('confirm')" :disabled="isProcessing"
                class="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-500 disabled:bg-slate-700 transition shadow-lg shadow-indigo-900/20 active:scale-95">
          {{ isProcessing ? 'Processing...' : 'Confirm Order' }}
        </button>
      </div>
    </div>
  </div>
</template>
