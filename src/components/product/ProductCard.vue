<script setup lang="ts">
import type { Product } from '@/types'
import { formatPrice } from '@/utils/helpers'

defineProps<{
  product: Product
}>()

defineEmits<{
  'add-to-cart': [product: Product]
}>()
</script>

<template>
  <div class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
    <!-- Image with Link -->
    <RouterLink :to="{ name: 'product-detail', params: { slug: product.slug } }" 
                class="block aspect-[4/5] bg-slate-50 relative overflow-hidden">
      <img :src="product.thumbnail" :alt="product.name" 
           class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider text-slate-900 border border-slate-100">
        {{ product.category.name }}
      </div>
    </RouterLink>

    <!-- Info -->
    <div class="p-6 flex flex-col flex-1 gap-4">
      <div class="space-y-1">
        <RouterLink :to="{ name: 'product-detail', params: { slug: product.slug } }" 
                    class="block font-bold text-slate-900 line-clamp-1 hover:text-indigo-600 transition">
          {{ product.name }}
        </RouterLink>
        <p class="text-indigo-600 font-black text-lg">{{ formatPrice(product.price) }}</p>
      </div>

      <button @click="$emit('add-to-cart', product)"
              class="mt-auto w-full bg-indigo-50 text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all duration-300 transform active:scale-95">
        Add to Cart
      </button>
    </div>
  </div>
</template>
