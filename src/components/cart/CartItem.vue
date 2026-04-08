<script setup lang="ts">
import type { CartItem } from '@/types'
import { formatPrice } from '@/utils/helpers'

defineProps<{
  item: CartItem
}>()

defineEmits<{
  'update-quantity': [quantity: number]
  'remove': []
}>()
</script>

<template>
  <div class="group bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 md:gap-6 hover:shadow-md transition-all duration-300">
    <!-- Image -->
    <div class="w-24 h-24 md:w-32 md:h-32 bg-slate-50 rounded-xl overflow-hidden shrink-0 border border-slate-50">
      <img :src="item.product.thumbnail" :alt="item.product.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>

    <!-- Info -->
    <div class="flex-1 min-w-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="space-y-1">
        <h3 class="font-bold text-slate-900 text-base md:text-lg truncate group-hover:text-indigo-600 transition-colors">{{ item.product.name }}</h3>
        <p class="text-sm font-bold text-indigo-600 bg-indigo-50 inline-block px-2 py-0.5 rounded">{{ formatPrice(item.product.price) }}</p>
      </div>

      <div class="flex items-center gap-6">
        <!-- Quantity Controls -->
        <div class="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
          <button @click="$emit('update-quantity', item.quantity - 1)" 
                  class="w-8 h-8 flex items-center justify-center font-bold hover:bg-white rounded-lg transition disabled:opacity-30 disabled:hover:bg-transparent"
                  :disabled="item.quantity <= 1">
            <span class="text-lg">−</span>
          </button>
          <span class="w-10 text-center font-black text-sm text-slate-700">{{ item.quantity }}</span>
          <button @click="$emit('update-quantity', item.quantity + 1)"
                  class="w-8 h-8 flex items-center justify-center font-bold hover:bg-white rounded-lg transition disabled:opacity-30 disabled:hover:bg-transparent"
                  :disabled="item.quantity >= item.product.stock">
            <span class="text-lg">+</span>
          </button>
        </div>
        
        <button @click="$emit('remove')" 
                class="hidden md:flex items-center gap-2 text-[10px] font-black text-slate-300 hover:text-red-500 transition-all uppercase tracking-widest group/remove">
          <span class="w-6 h-6 flex items-center justify-center rounded-full border border-slate-100 group-hover/remove:border-red-100 bg-white shadow-sm transition-all">✕</span>
          Remove
        </button>
      </div>

      <!-- Total -->
      <div class="text-right hidden lg:block w-32 border-l border-slate-50 pl-6">
        <p class="text-xs font-black text-slate-300 uppercase tracking-widest mb-1">Subtotal</p>
        <p class="text-lg font-black text-slate-900">{{ formatPrice(item.product.price * item.quantity) }}</p>
      </div>
    </div>

    <!-- Mobile Remove Button -->
    <button @click="$emit('remove')" 
            class="md:hidden self-start text-slate-300 p-1">
      ✕
    </button>
  </div>
</template>
