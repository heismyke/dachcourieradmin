import { apiClient } from './client'
import { adminMock } from '@/services/mock/admin.mock'
import type { CourierService } from '@/types/service'

export const servicesApi = {
  async list(): Promise<CourierService[]> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return adminMock.services()
    const { data } = await apiClient.get<CourierService[]>('/services')
    return data
  },
}
