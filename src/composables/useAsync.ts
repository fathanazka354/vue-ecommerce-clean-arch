import { ref, type Ref } from 'vue'
import type { ApiResult } from '../api/client'

/**
 * useAsync — composable untuk mengelola state async operation.
 *
 * Reusable wrapper yang mengelola loading/error/data
 * tanpa duplikasi di setiap component.
 */
export function useAsync<T, Args extends unknown[]>(
  fn: (...args: Args) => Promise<ApiResult<T>>,
) {
  const data      = ref<T | null>(null) as Ref<T | null>
  const isLoading = ref(false)
  const error     = ref<string | null>(null)
  const isSuccess = ref(false)

  async function execute(...args: Args): Promise<ApiResult<T>> {
    isLoading.value = true
    error.value     = null
    isSuccess.value = false

    const result = await fn(...args)

    if (result.ok) {
      data.value      = result.data
      isSuccess.value = true
    } else {
      error.value = result.error.message
    }

    isLoading.value = false
    return result
  }

  function reset() {
    data.value      = null
    isLoading.value = false
    error.value     = null
    isSuccess.value = false
  }

  return { data, isLoading, error, isSuccess, execute, reset }
}
