import type { AxiosInstance } from 'axios'
import { safeRequest, type ApiResult } from '../client'
import type { AuthTokens, User } from '../../types'

export function createAuthApi(client: AxiosInstance) {
  return {
    login: (email: string, password: string): Promise<ApiResult<{ user: User; tokens: AuthTokens }>> =>
      safeRequest(() =>
        client.post(
          '/auth/login',
          { email, password },
          { headers: { 'No-Auth': true } },
        ),
      ),

    register: (payload: {
      name: string
      email: string
      password: string
      passwordConfirmation: string
    }): Promise<ApiResult<{ user: User; tokens: AuthTokens }>> =>
      safeRequest(() =>
        client.post('/auth/register', payload, {
          headers: { 'No-Auth': true },
        }),
      ),

    logout: (): Promise<ApiResult<void>> =>
      safeRequest(() => client.post('/auth/logout')),

    getProfile: (): Promise<ApiResult<User>> =>
      safeRequest(() => client.get('/auth/me')),

    updateProfile: (payload: Partial<User>): Promise<ApiResult<User>> =>
      safeRequest(() => client.put('/auth/profile', payload)),
  }
}
