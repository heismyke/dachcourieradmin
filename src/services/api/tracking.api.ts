import { apiClient } from './client'
import { adminMock } from '@/services/mock/admin.mock'

export const trackingApi = {
  async liveDeliveries() {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return adminMock.liveDeliveries()
    const { data } = await apiClient.get('/tracking/live')
    return data
  },
}
