import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { setupMockAdapter, getMockResponse } from './mock/mockAdapter'

// ── ApiResult — padanan NetworkResult di Kotlin ───────────────
// Discriminated union sebagai pengganti try/catch di component/store
export type ApiResult<T> =
  | { ok: true;  data: T }
  | { ok: false; error: ApiError }

export interface ApiError {
  code: number
  message: string
  errors?: Record<string, string[]>  // validation errors dari server
}

// Helper untuk buat result
export const ok  = <T>(data: T): ApiResult<T>  => ({ ok: true, data })
export const err = (error: ApiError): ApiResult<never> => ({ ok: false, error })

// ── Token storage ─────────────────────────────────────────────
// Abstrak storage supaya bisa ganti dari localStorage ke cookie
const TOKEN_KEY   = 'access_token'
const REFRESH_KEY = 'refresh_token'

export const tokenStorage = {
  getAccess:   () => localStorage.getItem(TOKEN_KEY),
  getRefresh:  () => localStorage.getItem(REFRESH_KEY),
  save: (access: string, refresh: string) => {
    localStorage.setItem(TOKEN_KEY,   access)
    localStorage.setItem(REFRESH_KEY, refresh)
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}

// ── Axios instance factory ─────────────────────────────────────
let isRefreshing  = false
let refreshQueue: Array<(token: string) => void> = []

export function createApiClient(baseURL: string, isDebug = false): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: 30_000,
    headers: {
      'Accept':       'application/json',
      'Content-Type': 'application/json',
      'Platform':     'web',
    },
  })

  // Inisialisasi Mock Layer (Ultra Clean)
  setupMockAdapter(client)

  // ── Request interceptor: inject token ─────────────────────
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = tokenStorage.getAccess()
      if (token && !config.headers['No-Auth']) {
        config.headers.Authorization = `Bearer ${token}`
      }
      if (isDebug) {
        console.log(`→ ${config.method?.toUpperCase()} ${config.url}`)
      }
      return config
    },
    (error) => Promise.reject(error),
  )

  // ── Response interceptor: handle 401 + error normalization ─
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      if (isDebug) {
        console.log(`← ${response.status} ${response.config.url}`)
      }
      return response
    },
    async (error) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

      // Auto refresh token pada 401
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true

        if (isRefreshing) {
          // Antri request yang menunggu refresh selesai
          return new Promise((resolve) => {
            refreshQueue.push((token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              resolve(client(originalRequest))
            })
          })
        }

        isRefreshing = true
        try {
          const refreshToken = tokenStorage.getRefresh()
          if (!refreshToken) throw new Error('No refresh token')

          const { data } = await axios.post(`${baseURL}/auth/refresh`, {
            refresh_token: refreshToken,
          })

          const newToken = data.data.access_token
          tokenStorage.save(newToken, data.data.refresh_token)

          // Selesaikan semua request yang menunggu
          refreshQueue.forEach((cb) => cb(newToken))
          refreshQueue = []

          originalRequest.headers.Authorization = `Bearer ${newToken}`
          return client(originalRequest)
        } catch (_) {
          // Refresh gagal → logout
          tokenStorage.clear()
          refreshQueue = []
          // Event untuk trigger logout di auth store
          window.dispatchEvent(new CustomEvent('auth:session-expired'))
          return Promise.reject(error)
        } finally {
          isRefreshing = false
        }
      }

      return Promise.reject(error)
    },
  )

  return client
}

export async function safeRequest<T>(
  request: () => Promise<AxiosResponse<{ data: T; message: string }>>,
): Promise<ApiResult<T>> {
  try {
    const response = await request()
    return ok(response.data.data)
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? 0
      const url = error.config?.url ?? ''
      
      // Fallback to mock data if network error or server error
      if (status === 0 || status >= 500) {
        console.warn(`[API] Fallback to mock data for: ${url}`)
        const mockResponse = getMockResponse(url, error.config?.method?.toUpperCase() || 'GET')
        if (mockResponse !== undefined) return ok(mockResponse as T)
      }

      const serverMessage =
        error.response?.data?.message ?? parseErrorMessage(status)
      const validationErrors = error.response?.data?.errors

      if (!error.response) {
        if (error.code === 'ECONNABORTED') {
          return err({ code: 408, message: 'Koneksi timeout, coba lagi' })
        }
        return err({ code: 0, message: 'Tidak ada koneksi internet' })
      }

      return err({
        code:    status,
        message: serverMessage,
        errors:  validationErrors,
      })
    }
    return err({ code: -1, message: String(error) })
  }
}


// Helper untuk list response
export async function safeListRequest<T>(
  request: () => Promise<AxiosResponse<{ data: T[]; message: string; meta?: unknown }>>,
): Promise<ApiResult<T[]>> {
  try {
    const response = await request()
    return ok(response.data.data ?? [])
  } catch (error: unknown) {
    return safeRequest(() => request() as never)
  }
}

function parseErrorMessage(code: number): string {
  const messages: Record<number, string> = {
    400: 'Request tidak valid',
    401: 'Sesi habis, silakan login kembali',
    403: 'Kamu tidak memiliki akses',
    404: 'Data tidak ditemukan',
    409: 'Konflik data',
    422: 'Data yang dikirim tidak valid',
    429: 'Terlalu banyak request',
    500: 'Server bermasalah, coba lagi nanti',
    502: 'Server tidak merespon',
    503: 'Server sedang maintenance',
  }
  return messages[code] ?? `Error (${code})`
}
