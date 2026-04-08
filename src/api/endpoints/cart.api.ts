import type { AxiosInstance } from 'axios'
import { safeListRequest, safeRequest, type ApiResult } from '../client'
import type { CartItem } from '../../types'

export function createCartApi(client: AxiosInstance) {
  return {
    getCart: (): Promise<ApiResult<CartItem[]>> =>
      safeListRequest(() => client.get('/cart')),

    addItem: (productId: number, quantity: number): Promise<ApiResult<CartItem>> =>
      safeRequest(() =>
        client.post('/cart/items', { product_id: productId, quantity }),
      ),

    updateItem: (itemId: string, quantity: number): Promise<ApiResult<CartItem>> =>
      safeRequest(() => client.put(`/cart/items/${itemId}`, { quantity })),

    removeItem: (itemId: string): Promise<ApiResult<void>> =>
      safeRequest(() => client.delete(`/cart/items/${itemId}`)),

    applyCoupon: (code: string): Promise<ApiResult<{ discount: number; message: string }>> =>
      safeRequest(() => client.post('/cart/coupon', { code })),

    removeCoupon: (): Promise<ApiResult<void>> =>
      safeRequest(() => client.delete('/cart/coupon')),

    clearCart: (): Promise<ApiResult<void>> =>
      safeRequest(() => client.delete('/cart')),
  }
}
