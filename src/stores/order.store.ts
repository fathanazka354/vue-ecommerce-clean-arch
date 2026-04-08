import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useApi } from '../composables'
import { useCartStore } from './cart.store'
import type {
  Order,
  ShippingAddress,
  PaymentMethod,
  LoadingState,
} from '../types'

// ── useCheckoutStore ─────────────────────────────────────────
/**
 * Checkout adalah multi-step form — state perlu persisted
 * antar step agar user tidak kehilangan input saat navigasi.
 *
 * Step: address → payment → review → processing → success/fail
 */
export const useCheckoutStore = defineStore('checkout', () => {
  const router    = useRouter()
  const { api }   = useApi()
  const cartStore = useCartStore()

  type CheckoutStep = 'address' | 'payment' | 'review' | 'processing' | 'success' | 'failed'

  // ── State ─────────────────────────────────────────────────
  const currentStep     = ref<CheckoutStep>('address')
  const shippingAddress = ref<ShippingAddress>({
    fullName:   '',
    phone:      '',
    street:     '',
    city:       '',
    province:   '',
    postalCode: '',
    notes:      '',
  })
  const paymentMethod = ref<PaymentMethod>('transfer')
  const status        = ref<LoadingState>('idle')
  const error         = ref<string | null>(null)
  const completedOrder = ref<Order | null>(null)

  // ── Getters ───────────────────────────────────────────────
  const isProcessing = computed(() => status.value === 'loading')
  const canProceedToPayment = computed(() => {
    const a = shippingAddress.value
    return !!(a.fullName && a.phone && a.street && a.city && a.province && a.postalCode)
  })

  // ── Actions ───────────────────────────────────────────────
  function goToStep(step: CheckoutStep) {
    currentStep.value = step
  }

  function saveAddress(address: ShippingAddress) {
    shippingAddress.value = address
    currentStep.value     = 'payment'
  }

  function selectPayment(method: PaymentMethod) {
    paymentMethod.value = method
    currentStep.value   = 'review'
  }

  async function placeOrder() {
    currentStep.value = 'processing'
    status.value      = 'loading'
    error.value       = null

    const result = await api.orders.checkout({
      cartItems:       cartStore.items,
      shippingAddress: shippingAddress.value,
      paymentMethod:   paymentMethod.value,
      couponCode:      cartStore.couponCode ?? undefined,
    })

    if (result.ok) {
      completedOrder.value = result.data
      cartStore.clearCart()
      currentStep.value = 'success'
      status.value      = 'success'
      // Navigate ke halaman success
      await router.push({
        name:   'order-success',
        params: { orderId: result.data.id },
      })
    } else {
      error.value       = result.error.message
      currentStep.value = 'failed'
      status.value      = 'error'
    }
  }

  function reset() {
    currentStep.value = 'address'
    shippingAddress.value = {
      fullName: '', phone: '', street: '',
      city: '', province: '', postalCode: '', notes: '',
    }
    paymentMethod.value  = 'transfer'
    status.value         = 'idle'
    error.value          = null
    completedOrder.value = null
  }

  return {
    // State
    currentStep, shippingAddress, paymentMethod,
    status, error, completedOrder,
    // Getters
    isProcessing, canProceedToPayment,
    // Actions
    goToStep, saveAddress, selectPayment, placeOrder, reset,
  }
})

// ── useOrderStore ─────────────────────────────────────────────
export const useOrderStore = defineStore('orders', () => {
  const { api } = useApi()

  // ── State ─────────────────────────────────────────────────
  const orders     = ref<Order[]>([])
  const orderMap   = ref(new Map<string, Order>())
  const status     = ref<LoadingState>('idle')
  const error      = ref<string | null>(null)

  // ── Getters ───────────────────────────────────────────────
  const isLoading  = computed(() => status.value === 'loading')
  const getById    = (id: string) => orderMap.value.get(id)

  // ── Actions ───────────────────────────────────────────────
  async function fetchOrders() {
    status.value = 'loading'
    error.value  = null

    const result = await api.orders.getOrders()

    if (result.ok) {
      orders.value = result.data
      result.data.forEach((o) => orderMap.value.set(o.id, o))
      status.value = 'success'
    } else {
      error.value  = result.error.message
      status.value = 'error'
    }
  }

  async function fetchOrderById(orderId: string): Promise<Order | null> {
    const cached = orderMap.value.get(orderId)
    if (cached) return cached

    const result = await api.orders.getOrderById(orderId)

    if (result.ok) {
      orderMap.value.set(result.data.id, result.data)
      return result.data
    }
    return null
  }

  async function cancelOrder(orderId: string) {
    const result = await api.orders.cancelOrder(orderId)
    if (result.ok) {
      orderMap.value.set(result.data.id, result.data)
      const idx = orders.value.findIndex((o) => o.id === orderId)
      if (idx !== -1) orders.value[idx] = result.data
    }
    return result
  }

  return {
    orders, status, error,
    isLoading, getById,
    fetchOrders, fetchOrderById, cancelOrder,
  }
})
