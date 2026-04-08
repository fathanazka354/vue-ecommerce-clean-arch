import { createProductApi } from './product.api'
import { createCartApi } from './cart.api'
import { createOrderApi } from './order.api'
import { createAuthApi } from './auth.api'

// Export all so they can be individually imported if needed
export * from './product.api'
export * from './cart.api'
export * from './order.api'
export * from './auth.api'

// ── Export semua API sebagai satu object ──────────────────────
export type AppApi = {
  products: ReturnType<typeof createProductApi>
  cart:     ReturnType<typeof createCartApi>
  orders:   ReturnType<typeof createOrderApi>
  auth:     ReturnType<typeof createAuthApi>
}
