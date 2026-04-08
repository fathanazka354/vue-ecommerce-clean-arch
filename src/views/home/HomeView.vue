<script setup lang="ts">
import { useProductStore } from '@/stores/product.store'
import { onMounted } from 'vue'
import ProductCard from '@/components/product/ProductCard.vue'
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton.vue'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchFeatured()
})
</script>

<template>
  <div class="space-y-16 py-8">
    <!-- Hero Section -->
    <section class="relative bg-slate-900 rounded-[2.5rem] overflow-hidden">
      <!-- Background Decorative Gradient -->
      <div class="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 pointer-events-none"></div>
      
      <div class="relative p-12 md:p-24 text-center space-y-8">
        <div class="inline-block bg-indigo-500/10 backdrop-blur-md px-4 py-2 rounded-full border border-indigo-500/20">
          <span class="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">Summer Collection 2026</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-white leading-tight">
          Elevate Your <br />
          <span class="text-indigo-400">Lifestyle.</span>
        </h1>
        
        <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Discover curated collections, limited editions, and the finest selection of premium tech products tailored for you.
        </p>
        
        <div class="pt-6">
          <RouterLink to="/products" 
                      class="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-indigo-500 transition-all duration-300 shadow-xl shadow-indigo-900/40 transform hover:-translate-y-1 inline-block">
            Shop Collection
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section>
      <div class="flex items-center justify-between mb-10">
        <div class="space-y-1">
          <h2 class="text-3xl font-black text-slate-900">Featured Products</h2>
          <p class="text-sm text-slate-500 font-medium">Handpicked items for your premium taste</p>
        </div>
        <RouterLink to="/products" class="text-indigo-600 font-bold hover:underline">View All</RouterLink>
      </div>

      <div v-if="productStore.isListLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCardSkeleton v-for="i in 4" :key="i" />
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in productStore.featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </div>
</template>
