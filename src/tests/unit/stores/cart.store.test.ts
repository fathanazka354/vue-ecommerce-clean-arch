// tests/unit/stores/cart.store.test.ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia }          from 'pinia'
import { useCartStore }   from '../../../src/stores/cart.store'
import { useAuthStore }   from '../../../src/stores/auth.store'

// Mock API
vi.mock('../../../src/composables', () => ({
  useApi: () => ({
    api: {
      cart: {
        addItem:      vi.fn().mockResolvedValue({ ok: true, data: {} }),
        updateItem:   vi.fn().mockResolvedValue({ ok: true, data: {} }),
        removeItem:   vi.fn().mockResolvedValue({ ok: true, data: null }),
        applyCoupon:  vi.fn().mockResolvedValue({ ok: true, data: { discount: 50_000, message: 'OK' } }),
        removeCoupon: vi.fn().mockResolvedValue({ ok: true, data: null }),
        clearCart:    vi.fn().mockResolvedValue({ ok: true, data: null }),
      },
    },
  }),
}))

// Mock auth store (guest by default)
vi.mock('../../../src/stores/auth.store', () => ({
  useAuthStore: vi.fn(() => ({ isLoggedIn: false })),
}))

const makeProduct = (overrides = {}) => ({
  id:       1,
  name:     'Sepatu Running',
  slug:     'sepatu-running',
  price:    250_000,
  stock:    10,
  images:   [],
  thumbnail: '',
  category: { id: 1, name: 'Shoes', slug: 'shoes', parentId: null },
  description: '', brand: '', originalPrice: undefined,
  rating: 4.5, reviewCount: 100, tags: [], isActive: true, createdAt: '',
  ...overrides,
})

describe('useCartStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  // ── addItem ──────────────────────────────────────────────
  describe('addItem', () => {
    it('adds new product to cart', async () => {
      const store   = useCartStore()
      const product = makeProduct()

      await store.addItem(product, 2)

      expect(store.items).toHaveLength(1)
      expect(store.items[0].productId).toBe(1)
      expect(store.items[0].quantity).toBe(2)
    })

    it('increments quantity if product already in cart', async () => {
      const store   = useCartStore()
      const product = makeProduct()

      await store.addItem(product, 1)
      await store.addItem(product, 3)

      expect(store.items).toHaveLength(1)
      expect(store.items[0].quantity).toBe(4)
    })

    it('does not exceed available stock', async () => {
      const store   = useCartStore()
      const product = makeProduct({ stock: 3 })

      await store.addItem(product, 10)

      expect(store.items[0].quantity).toBe(3)  // capped at stock
    })

    it('saves to localStorage when guest', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct(), 1)

      const saved = JSON.parse(localStorage.getItem('vue_ecommerce_cart') ?? '[]')
      expect(saved).toHaveLength(1)
    })
  })

  // ── removeItem ────────────────────────────────────────────
  describe('removeItem', () => {
    it('removes item by id', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct(), 1)

      const itemId = store.items[0].id
      store.removeItem(itemId)

      expect(store.items).toHaveLength(0)
    })
  })

  // ── updateQuantity ────────────────────────────────────────
  describe('updateQuantity', () => {
    it('updates quantity correctly', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct(), 1)

      const itemId = store.items[0].id
      await store.updateQuantity(itemId, 5)

      expect(store.items[0].quantity).toBe(5)
    })

    it('minimum quantity is 1', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct(), 2)

      const itemId = store.items[0].id
      await store.updateQuantity(itemId, 0)

      expect(store.items[0].quantity).toBe(1)
    })
  })

  // ── computed summary ──────────────────────────────────────
  describe('summary', () => {
    it('calculates subtotal correctly', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct({ price: 100_000 }), 2)
      await store.addItem(makeProduct({ id: 2, price: 50_000 }), 1)

      expect(store.subtotal).toBe(250_000)
    })

    it('applies free shipping above threshold', async () => {
      const store = useCartStore()
      // threshold = 150_000
      await store.addItem(makeProduct({ price: 200_000 }), 1)

      expect(store.shippingCost).toBe(0)
    })

    it('charges shipping below threshold', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct({ price: 50_000 }), 1)

      expect(store.shippingCost).toBe(15_000)
    })

    it('calculates tax at 11%', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct({ price: 100_000 }), 1)

      expect(store.taxAmount).toBe(11_000)
    })
  })

  // ── applyCoupon ───────────────────────────────────────────
  describe('applyCoupon', () => {
    it('applies discount from coupon', async () => {
      const store   = useCartStore()
      const success = await store.applyCoupon('DISKON50')

      expect(success).toBe(true)
      expect(store.discount).toBe(50_000)
      expect(store.couponCode).toBe('DISKON50')
    })
  })

  // ── clearCart ─────────────────────────────────────────────
  describe('clearCart', () => {
    it('removes all items and clears storage', async () => {
      const store = useCartStore()
      await store.addItem(makeProduct(), 2)
      store.clearCart()

      expect(store.items).toHaveLength(0)
      expect(localStorage.getItem('vue_ecommerce_cart')).toBeNull()
    })
  })
})
