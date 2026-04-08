<script setup lang="ts">
import { useProductDetail } from '@/composables'
import { useCartStore } from '@/stores/cart.store'
import { formatPrice } from '@/utils/helpers'

const props = defineProps<{
  slug: string
}>()

const { product, isLoading, error, discountPercent, isInStock } = useProductDetail(() => props.slug)
const cartStore = useCartStore()

const handleAddToCart = () => {
  if (product.value) {
    cartStore.addItem(product.value)
  }
}
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <div v-if="isLoading" class="flex flex-col md:flex-row gap-12 animate-pulse">
      <div class="w-full md:w-1/2 aspect-square bg-slate-200 rounded-2xl"></div>
      <div class="w-full md:w-1/2 space-y-6">
        <div class="h-10 bg-slate-200 rounded w-3/4"></div>
        <div class="h-6 bg-slate-200 rounded w-1/4"></div>
        <div class="h-32 bg-slate-200 rounded w-full"></div>
      </div>
    </div>

    <div v-else-if="product" class="flex flex-col md:flex-row gap-12">
      <!-- Product Image -->
      <div class="w-full md:w-1/2">
        <div class="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
          <img :src="product.images?.[0] || product.thumbnail" :alt="product.name" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- Product Info -->
      <div class="w-full md:w-1/2 space-y-8">
        <div>
          <h1 class="text-3xl font-black text-slate-900 mb-2">{{ product.name }}</h1>
          <p class="text-indigo-600 text-2xl font-bold">{{ formatPrice(product.price) }}</p>
          <div v-if="discountPercent > 0" class="mt-2 inline-block bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">
            SAVE {{ discountPercent }}%
          </div>
        </div>

        <div class="prose prose-slate max-w-none">
          <p>{{ product.description }}</p>
        </div>

        <div class="flex items-center gap-4">
          <button @click="handleAddToCart" :disabled="!isInStock"
                  class="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:bg-slate-300 transition shadow-lg shadow-indigo-100">
            {{ isInStock ? 'Add to Cart' : 'Out of Stock' }}
          </button>
        </div>

        <div class="border-t border-slate-100 pt-6 space-y-4">
          <div class="flex items-center gap-3 text-sm text-slate-500">
            <span class="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center">🚚</span>
            Free shipping on orders over Rp 150.000
          </div>
          <div class="flex items-center gap-3 text-sm text-slate-500">
            <span class="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center">🛡️</span>
            14 days return policy
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="error" class="text-center py-20">
      <h2 class="text-2xl font-bold text-slate-900 mb-4">{{ error }}</h2>
      <RouterLink to="/products" class="text-indigo-600 font-bold hover:underline">Back to products</RouterLink>
    </div>
  </div>
</template>
