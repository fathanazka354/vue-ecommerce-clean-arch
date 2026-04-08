import { defineStore } from 'pinia'
import { ref, computed, shallowRef } from 'vue'
import { useApi } from '../composables'
import type { Product, Category, LoadingState } from '../types'

/**
 * useProductStore — state untuk product listing dan detail.
 *
 * Pola yang dipakai: "normalized state"
 * Product disimpan di Map (productMap) bukan array,
 * sehingga lookup by id O(1) — tidak perlu .find() setiap kali.
 *
 * productIds hanya menyimpan urutan untuk tampilan list.
 */
export const useProductStore = defineStore('products', () => {
  const { api } = useApi()

  // ── State ────────────────────────────────────────────────
  // Normalized: Map<id, Product> — O(1) lookup
  const productMap  = shallowRef(new Map<number, Product>())
  const productIds  = ref<number[]>([])   // urutan untuk list
  const categories  = ref<Category[]>([])
  const featured    = ref<number[]>([])   // id product featured

  // Loading states per operasi
  const listStatus    = ref<LoadingState>('idle')
  const detailStatus  = ref<LoadingState>('idle')
  const listError     = ref<string | null>(null)
  const detailError   = ref<string | null>(null)

  // Pagination
  const currentPage   = ref(1)
  const totalPages    = ref(1)
  const totalItems    = ref(0)

  // Active filters
  const activeFilters = ref({
    search:     '',
    categoryId: null as number | null,
    minPrice:   null as number | null,
    maxPrice:   null as number | null,
    sortBy:     'newest' as 'price_asc' | 'price_desc' | 'newest' | 'popular',
  })

  // ── Getters ───────────────────────────────────────────────
  // Ambil product dari Map berdasarkan urutan ids
  const products = computed<Product[]>(() =>
    productIds.value
      .map((id) => productMap.value.get(id))
      .filter(Boolean) as Product[],
  )

  const featuredProducts = computed<Product[]>(() =>
    featured.value
      .map((id) => productMap.value.get(id))
      .filter(Boolean) as Product[],
  )

  const isListLoading   = computed(() => listStatus.value   === 'loading')
  const isDetailLoading = computed(() => detailStatus.value === 'loading')
  const hasMore         = computed(() => currentPage.value < totalPages.value)

  // ── Actions ───────────────────────────────────────────────
  async function fetchProducts(page = 1, append = false) {
    listStatus.value = 'loading'
    listError.value  = null

    const result = await api.products.getProducts({
      page,
      perPage:    12,
      search:     activeFilters.value.search || undefined,
      categoryId: activeFilters.value.categoryId ?? undefined,
      minPrice:   activeFilters.value.minPrice   ?? undefined,
      maxPrice:   activeFilters.value.maxPrice   ?? undefined,
      sortBy:     activeFilters.value.sortBy,
    })

    if (result.ok) {
      // Upsert ke Map
      const newMap = new Map(productMap.value)
      result.data.forEach((p) => newMap.set(p.id, p))
      productMap.value = newMap

      const newIds = result.data.map((p) => p.id)
      productIds.value = append
        ? [...productIds.value, ...newIds]
        : newIds

      currentPage.value = page
      listStatus.value  = 'success'
    } else {
      listError.value  = result.error.message
      listStatus.value = 'error'
    }
  }

  async function fetchProductBySlug(slug: string): Promise<Product | null> {
    detailStatus.value = 'loading'
    detailError.value  = null

    const result = await api.products.getProductBySlug(slug)

    if (result.ok) {
      // Upsert ke Map
      const newMap = new Map(productMap.value)
      newMap.set(result.data.id, result.data)
      productMap.value = newMap

      detailStatus.value = 'success'
      return result.data
    } else {
      detailError.value  = result.error.message
      detailStatus.value = 'error'
      return null
    }
  }

  async function fetchFeatured() {
    const result = await api.products.getFeaturedProducts()
    if (result.ok) {
      const newMap = new Map(productMap.value)
      result.data.forEach((p) => newMap.set(p.id, p))
      productMap.value  = newMap
      featured.value    = result.data.map((p) => p.id)
    }
  }

  async function fetchCategories() {
    const result = await api.products.getCategories()
    if (result.ok) categories.value = result.data
  }

  // Ambil product dari cache (O(1)) atau null kalau belum di-fetch
  function getProductById(id: number): Product | undefined {
    return productMap.value.get(id)
  }

  function setFilter(filter: Partial<typeof activeFilters.value>) {
    activeFilters.value = { ...activeFilters.value, ...filter }
    // Reset ke halaman 1 saat filter berubah
    currentPage.value = 1
    // Langsung fetch ulang
    fetchProducts(1)
  }

  function resetFilters() {
    activeFilters.value = {
      search:     '',
      categoryId: null,
      minPrice:   null,
      maxPrice:   null,
      sortBy:     'newest',
    }
    fetchProducts(1)
  }

  return {
    // State
    categories, currentPage, totalPages, totalItems,
    listStatus, detailStatus, listError, detailError, activeFilters,
    // Getters
    products, featuredProducts, isListLoading, isDetailLoading, hasMore,
    // Actions
    fetchProducts, fetchProductBySlug, fetchFeatured,
    fetchCategories, getProductById, setFilter, resetFilters,
  }
})
