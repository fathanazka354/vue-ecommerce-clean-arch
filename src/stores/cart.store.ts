import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useApi } from '../composables'
import { useAuthStore } from './auth.store'
import type { CartItem, CartSummary, Product } from '../types'
import { generateId } from '../utils/helpers'

const CART_STORAGE_KEY = 'vue_ecommerce_cart'
const TAX_RATE         = 0.11  // PPN 11%
const FREE_SHIPPING_THRESHOLD = 150_000

/**
 * useCartStore — state untuk cart.
 *
 * Strategi dual storage:
 * - Guest: disimpan di localStorage saja
 * - Logged in: disimpan di server DAN disync ke localStorage
 *
 * Kalau user login setelah menambah item sebagai guest,
 * cart guest otomatis di-merge ke cart server.
 */
export const useCartStore = defineStore('cart', () => {
  const { api }  = useApi()
  const authStore = useAuthStore()

  // ── State ─────────────────────────────────────────────────
  const items      = ref<CartItem[]>([])
  const couponCode = ref<string | null>(null)
  const discount   = ref(0)
  const isLoading  = ref(false)
  const error      = ref<string | null>(null)

  // ── Getters ───────────────────────────────────────────────
  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  )

  const subtotal = computed(() =>
    items.value.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  )

  const shippingCost = computed(() =>
    subtotal.value >= FREE_SHIPPING_THRESHOLD ? 0 : 15_000,
  )

  const taxAmount = computed(() =>
    Math.round((subtotal.value - discount.value) * TAX_RATE),
  )

  const total = computed(() =>
    subtotal.value - discount.value + taxAmount.value + shippingCost.value,
  )

  // Semua summary dalam satu computed — untuk dikirim ke checkout
  const summary = computed<CartSummary>(() => ({
    subtotal:  subtotal.value,
    discount:  discount.value,
    tax:       taxAmount.value,
    shipping:  shippingCost.value,
    total:     total.value,
    itemCount: itemCount.value,
  }))

  const isEmpty = computed(() => items.value.length === 0)

  // ── Persistence ke localStorage ───────────────────────────
  // Otomatis simpan setiap kali items berubah (guest mode)
  watch(
    items,
    (newItems) => {
      if (!authStore.isLoggedIn) {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newItems))
      }
    },
    { deep: true },
  )

  // ── Actions ───────────────────────────────────────────────
  function loadFromStorage() {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      if (stored) items.value = JSON.parse(stored)
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY)
    }
  }

  async function addItem(product: Product, quantity = 1) {
    // Optimistic update — update UI dulu, sync ke server setelahnya
    const existing = items.value.find((i) => i.productId === product.id)

    if (existing) {
      existing.quantity = Math.min(
        existing.quantity + quantity,
        product.stock,  // tidak boleh melebihi stock
      )
    } else {
      items.value.push({
        id:        generateId(),
        productId: product.id,
        product,
        quantity:  Math.min(quantity, product.stock),
        addedAt:   new Date().toISOString(),
      })
    }

    // Sync ke server kalau sudah login
    if (authStore.isLoggedIn) {
      const result = await api.cart.addItem(product.id, quantity)
      if (!result.ok) {
        // Rollback kalau gagal
        removeItem(existing ? existing.id : items.value.at(-1)!.id)
        error.value = result.error.message
      }
    }
  }

  async function updateQuantity(itemId: string, quantity: number) {
    const item = items.value.find((i) => i.id === itemId)
    if (!item) return

    const prevQty    = item.quantity
    item.quantity    = Math.max(1, Math.min(quantity, item.product.stock))

    if (authStore.isLoggedIn) {
      const result = await api.cart.updateItem(itemId, item.quantity)
      if (!result.ok) {
        item.quantity = prevQty  // rollback
        error.value   = result.error.message
      }
    }
  }

  function removeItem(itemId: string) {
    items.value = items.value.filter((i) => i.id !== itemId)

    if (authStore.isLoggedIn) {
      api.cart.removeItem(itemId)  // fire and forget
    }
  }

  async function applyCoupon(code: string): Promise<boolean> {
    isLoading.value = true
    const result    = await api.cart.applyCoupon(code)
    isLoading.value = false

    if (result.ok) {
      couponCode.value = code
      discount.value   = result.data.discount
      return true
    } else {
      error.value = result.error.message
      return false
    }
  }

  function removeCoupon() {
    couponCode.value = null
    discount.value   = 0
    if (authStore.isLoggedIn) api.cart.removeCoupon()
  }

  function clearCart() {
    items.value      = []
    couponCode.value = null
    discount.value   = 0
    localStorage.removeItem(CART_STORAGE_KEY)
    if (authStore.isLoggedIn) api.cart.clearCart()
  }

  // Merge guest cart ke server setelah login
  async function mergeGuestCart() {
    const guestItems = items.value
    if (guestItems.length === 0) return

    isLoading.value = true
    for (const item of guestItems) {
      await api.cart.addItem(item.productId, item.quantity)
    }
    isLoading.value = false
  }

  // Fetch cart dari server (setelah login)
  async function fetchServerCart() {
    const result = await api.cart.getCart()
    if (result.ok) items.value = result.data
  }

  return {
    // State
    items, couponCode, discount, isLoading, error,
    // Getters
    itemCount, subtotal, shippingCost, taxAmount, total, summary, isEmpty,
    // Actions
    loadFromStorage, addItem, updateQuantity, removeItem,
    applyCoupon, removeCoupon, clearCart,
    mergeGuestCart, fetchServerCart,
  }
})
