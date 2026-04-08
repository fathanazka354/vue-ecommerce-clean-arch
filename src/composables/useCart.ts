import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart.store'

/**
 * useCart — thin wrapper atas CartStore untuk component.
 * Menyederhanakan API yang dipakai di template.
 */
export function useCart() {
  const store = useCartStore()
  const { items, itemCount, summary, isEmpty, isLoading, error, couponCode } =
    storeToRefs(store)

  // Format harga untuk display
  function formatPrice(amount: number) {
    return new Intl.NumberFormat('id-ID', {
      style:    'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return {
    items, itemCount, summary, isEmpty, isLoading, error, couponCode,
    addItem:        store.addItem,
    updateQuantity: store.updateQuantity,
    removeItem:     store.removeItem,
    applyCoupon:    store.applyCoupon,
    removeCoupon:   store.removeCoupon,
    clearCart:      store.clearCart,
    formatPrice,
  }
}
