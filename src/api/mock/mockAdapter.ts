import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import * as MockData from '../mockData'

/**
 * mockAdapter — Interceptor untuk mensimulasikan API response.
 * 
 * Layer ini memisahkan logika mock dari API client utama.
 * Sangat berguna untuk:
 * 1. Development saat backend belum siap.
 * 2. Demo aplikasi tanpa server.
 * 3. Testing.
 */

// Konfigurasi mock
const MOCK_CONFIG = {
  enabled: true,
  delay: 800, // ms simulated latency
}

export function setupMockAdapter(client: AxiosInstance) {
  if (!MOCK_CONFIG.enabled) return

  client.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
    const url = config.url || ''
    const method = config.method?.toUpperCase() || 'GET'
    
    // Cari mock response berdasarkan URL
    const mockResponse = getMockResponse(url, method)

    if (mockResponse !== undefined) {
      // Simulasikan delay network
      await new Promise(resolve => setTimeout(resolve, MOCK_CONFIG.delay));

      // "Hijack" request dengan melempar error khusus yang berisi data mock
      // Atau gunakan cara lain jika menggunakan library seperti axios-mock-adapter.
      // Di sini kita gunakan trik: lempar error yang ditangkap oleh safeRequest
      // Tapi kita ingin client.ts tetap bersih, jadi kita return dummy yang mensimulasikan kegagalan
      // Namun safeRequest kita sudah menghandle status 0/500 ke mock.
      
      // Agar lebih clean, kita bisa modifikasi safeRequest di client.ts nanti.
      // Untuk sekarang, kita biarkan interceptor ini menandai request.
      ;(config as any)._isMocked = true;
    }

    return config
  })
}

/**
 * Pemetaan URL ke Mock Data
 */
export function getMockResponse(url: string, method: string): any {
  if (url.includes('/products/featured')) return MockData.MOCK_PRODUCTS.slice(0, 4)
  
  if (url.includes('/related')) {
    return MockData.MOCK_PRODUCTS.slice(0, 4)
  }

  if (url.includes('/products/')) {
    const parts = url.split('/products/').pop()?.split('/') || []
    const slug = parts[0]?.split('?')[0]
    return MockData.MOCK_PRODUCTS.find(p => p.slug === slug) ?? MockData.MOCK_PRODUCTS[0]
  }

  if (url.includes('/products')) return MockData.MOCK_PRODUCTS
  if (url.includes('/categories')) return MockData.MOCK_CATEGORIES
  if (url.includes('/auth/me')) return MockData.MOCK_USER
  if (url.includes('/orders')) return MockData.MOCK_ORDERS
  
  if (url.includes('/auth/login') || url.includes('/auth/register')) {
    return { 
      user: MockData.MOCK_USER, 
      tokens: { 
        accessToken: 'mock-access-token', 
        refreshToken: 'mock-refresh-token',
        expiresIn: 3600
      } 
    }
  }

  if (url.includes('/cart/coupon') && method === 'POST') {
    return { discount: 50000, message: 'Kupon berhasil digunakan' }
  }

  if (url.includes('/cart')) return []

  return undefined
}
