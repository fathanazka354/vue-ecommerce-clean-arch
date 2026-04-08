import type { AxiosInstance } from 'axios'
import { safeListRequest, safeRequest, type ApiResult } from '../client'
import type { CheckoutPayload, Order } from '../../types'

export function createOrderApi(client: AxiosInstance) {
  return {
    checkout: (payload: CheckoutPayload): Promise<ApiResult<Order>> =>
      safeRequest(() => client.post('/orders', payload)),

    getOrders: (params?: { page?: number; status?: string }): Promise<ApiResult<Order[]>> =>
      safeListRequest(() => client.get('/orders', { params })),

    getOrderById: (orderId: string): Promise<ApiResult<Order>> =>
      safeRequest(() => client.get(`/orders/${orderId}`)),

    cancelOrder: (orderId: string): Promise<ApiResult<Order>> =>
      safeRequest(() => client.post(`/orders/${orderId}/cancel`)),
  }
}
