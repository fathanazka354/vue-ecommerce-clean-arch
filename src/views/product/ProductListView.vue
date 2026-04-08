<script setup lang="ts">
import { useProductList, useCart } from '../../composables'
import ProductCard from '../../components/product/ProductCard.vue'
import ProductCardSkeleton from '../../components/product/ProductCardSkeleton.vue'
import type { Product } from '../../types'
import BaseInput from '../../components/ui/BaseInput.vue'
import BaseSelect from '../../components/ui/BaseSelect.vue'

const {
  products, categories, isLoading, hasMore,
  activeFilters, error,
  loadMore, setSearch, setCategory, setSortBy, resetFilters,
} = useProductList()

const { addItem } = useCart()

const sortOptions = [
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
]

function handleAddToCart(product: Product) {
  addItem(product, 1)
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex flex-col lg:flex-row gap-8">

      <!-- Filters sidebar -->
      <aside class="w-full lg:w-64 shrink-0 space-y-8">
        <!-- Search (Mobile/Tablet only - hidden on Desktop because Navbar usually has search) -->
        <!-- Actually, keep it here for specific product filtering -->
        <div class="relative group">
          <BaseInput :model-value="activeFilters.search" placeholder="Search products..."
            @update:model-value="setSearch($event as string)" />
          <span
            class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition pointer-events-none">🔍</span>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <!-- Categories -->
          <div>
            <h3 class="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Categories</h3>
            <ul class="space-y-2">
              <li class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200"
                :class="activeFilters.categoryId === undefined ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:bg-slate-50'"
                @click="setCategory(undefined as any)">
                All Products
              </li>
              <li v-for="cat in categories" :key="cat.id"
                class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200"
                :class="activeFilters.categoryId === cat.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:bg-slate-50'"
                @click="setCategory(cat.id)">
                {{ cat.name }}
              </li>
            </ul>
          </div>

          <!-- Sort -->
          <div class="pt-6 border-t border-slate-50">
            <BaseSelect label="Sort By" :model-value="activeFilters.sortBy" :options="sortOptions"
              @update:model-value="setSortBy($event as any)" />
          </div>

          <button @click="resetFilters"
            class="w-full py-3 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition">
            Reset Filters
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 space-y-8">
        <!-- Header -->
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-black text-slate-900">
            {{activeFilters.categoryId ? categories.find(c => c.id === activeFilters.categoryId)?.name : 'All Products'
            }}
          </h1>
          <p class="text-sm text-slate-500 font-bold">{{ products.length }} products found</p>
        </div>

        <!-- States -->
        <div v-if="isLoading && products.length === 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCardSkeleton v-for="n in 6" :key="n" />
        </div>

        <div v-else-if="error" class="bg-red-50 p-12 rounded-3xl text-center space-y-4 border border-red-100">
          <p class="text-red-600 font-bold">{{ error }}</p>
          <button @click="resetFilters"
            class="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition">
            Try Again
          </button>
        </div>

        <div v-else-if="products.length === 0" class="bg-slate-50 p-24 rounded-3xl text-center space-y-4">
          <span class="text-6xl block mb-6">🔍</span>
          <p class="text-slate-500 font-bold">No products found matching your search.</p>
          <button @click="resetFilters" class="text-indigo-600 font-bold hover:underline">Clear all filters</button>
        </div>

        <!-- Product Grid -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          <ProductCard v-for="product in products" :key="product.id" :product="product"
            @add-to-cart="handleAddToCart" />
        </div>

        <!-- Load More -->
        <div v-if="hasMore" class="flex justify-center pt-8">
          <button :disabled="isLoading"
            class="bg-white border-2 border-slate-100 px-12 py-4 rounded-2xl font-black text-slate-900 hover:border-indigo-600 hover:text-indigo-600 disabled:opacity-50 transition-all duration-300"
            @click="loadMore">
            {{ isLoading ? 'Loading...' : 'Load More Products' }}
          </button>
        </div>
      </main>
    </div>
  </div>
</template>
