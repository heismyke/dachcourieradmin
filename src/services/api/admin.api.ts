import { apiClient } from './client'
import { adminMock } from '@/services/mock/admin.mock'

export const adminApi = {
  async dashboard() {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return adminMock.dashboard()
    const { data } = await apiClient.get('/dashboard')
    return data
  },
}
