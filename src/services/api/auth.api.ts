import { apiClient } from './client'
import { getMockCurrentUser, loginMockStaff } from '@/services/mock/auth.mock'
import type { AdminSession, AdminUser } from '@/types/auth'

interface LoginResponse {
  session: AdminSession
  user: AdminUser
  permissions: string[]
}

export const authApi = {
  async login(email: string, password: string): Promise<LoginResponse> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return loginMockStaff(email)
    const { data } = await apiClient.post<LoginResponse>('/auth/login', { email, password })
    return data
  },
  async logout(): Promise<void> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return
    await apiClient.post('/auth/logout')
  },
  async currentUser(): Promise<AdminUser> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return getMockCurrentUser()
    const { data } = await apiClient.get<AdminUser>('/auth/me')
    return data
  },
  async updateProfile(payload: Partial<AdminUser>): Promise<AdminUser> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false')
      return { ...(await getMockCurrentUser()), ...payload }
    const { data } = await apiClient.patch<AdminUser>('/auth/me', payload)
    return data
  },
  async changePassword(): Promise<void> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return
    await apiClient.post('/auth/change-password')
  },
}
