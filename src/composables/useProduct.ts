import { ref, computed, watch, onMounted, isRef, type Ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../stores/product.store'
import type { Product } from '../types'

/**
 * useProductList — composable untuk halaman product listing.
 * Menyembunyikan detail store dari component.
 */
export function useProductList() {
  const store = useProductStore()
  const {
    products, categories, isListLoading, hasMore,
    currentPage, totalItems, activeFilters, listError,
  } = storeToRefs(store)

  onMounted(() => {
    if (products.value.length === 0) {
      store.fetchProducts()
      store.fetchCategories()
    }
  })

  function loadMore() {
    if (hasMore.value && !isListLoading.value) {
      store.fetchProducts(currentPage.value + 1, true)
    }
  }

  function setSearch(q: string) {
    store.setFilter({ search: q })
  }

  function setCategory(id: number | null) {
    store.setFilter({ categoryId: id })
  }

  function setSortBy(sort: typeof activeFilters.value.sortBy) {
    store.setFilter({ sortBy: sort })
  }

  return {
    products, categories, isLoading: isListLoading,
    hasMore, totalItems, activeFilters, error: listError,
    loadMore, setSearch, setCategory, setSortBy,
    resetFilters: store.resetFilters,
  }
}

/**
 * useProductDetail — composable untuk halaman detail product.
 */
export function useProductDetail(slug: string | Ref<string> | (() => string)) {
  const store   = useProductStore()
  const product = ref<Product | null>(null)
  const { isDetailLoading: isLoading, detailError: error } = storeToRefs(store)

  const fetchDetail = async () => {
    const slugValue = typeof slug === 'function' ? slug() : (isRef(slug) ? slug.value : slug)
    product.value = await store.fetchProductBySlug(slugValue)
  }

  // Watch for slug changes (e.g. navigation between products)
  watch(() => (typeof slug === 'function' ? slug() : (isRef(slug) ? slug.value : slug)), fetchDetail, { immediate: true })

  const discountPercent = computed(() => {
    if (!product.value?.originalPrice) return 0
    return Math.round(
      ((product.value.originalPrice - product.value.price) /
        product.value.originalPrice) *
        100,
    )
  })

  const isInStock = computed(() => (product.value?.stock ?? 0) > 0)

  return { product, isLoading, error, discountPercent, isInStock, fetchDetail }
}
