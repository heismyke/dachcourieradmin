import { apiClient, unwrapList } from './client'
import { mapDelivery } from './mappers'

export const trackingApi = {
  async liveDeliveries() {
    const { data } = await apiClient.get('/deliveries')
    return unwrapList<Record<string, unknown>>(data).map(mapDelivery)
  },
}
