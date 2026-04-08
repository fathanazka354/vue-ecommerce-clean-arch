import { inject, type InjectionKey } from 'vue'
import type { AppApi } from '../api/endpoints'

// ── useApi ────────────────────────────────────────────────────
/**
 * Composable untuk akses API instance.
 * API di-provide di main.ts dan di-inject di sini.
 */
export const API_KEY: InjectionKey<AppApi> = Symbol('api')

export function useApi() {
  const api = inject(API_KEY)
  if (!api) throw new Error('API not provided. Wrap app with provideApi()')
  return { api }
}
