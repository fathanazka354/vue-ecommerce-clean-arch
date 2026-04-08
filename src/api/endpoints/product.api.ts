import type { AxiosInstance } from 'axios'
import { safeListRequest, safeRequest, type ApiResult } from '../client'
import type { Category, PaginatedResponse, Product } from '../../types'

export function createProductApi(client: AxiosInstance) {
  return {
    getProducts: (params?: {
      page?: number
      perPage?: number
      search?: string
      categoryId?: number
      minPrice?: number
      maxPrice?: number
      sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular'
    }): Promise<ApiResult<PaginatedResponse<Product>['data']>> =>
      safeListRequest(() => client.get('/products', { params })),

    getProductBySlug: (slug: string): Promise<ApiResult<Product>> =>
      safeRequest(() => client.get(`/products/${slug}`)),

    getFeaturedProducts: (): Promise<ApiResult<Product[]>> =>
      safeListRequest(() => client.get('/products/featured')),

    getRelatedProducts: (productId: number): Promise<ApiResult<Product[]>> =>
      safeListRequest(() => client.get(`/products/${productId}/related`)),

    getCategories: (): Promise<ApiResult<Category[]>> =>
      safeListRequest(() => client.get('/categories')),
  }
}
