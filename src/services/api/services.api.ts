import { apiClient, unwrapData, unwrapList } from './client'
import { mapService } from './mappers'
import type { CourierService } from '@/types/service'

export const servicesApi = {
  async list(): Promise<CourierService[]> {
    const { data } = await apiClient.get('/services')
    return unwrapList<Record<string, unknown>>(data).map(mapService)
  },
  async create(payload: Omit<CourierService, 'id'>): Promise<CourierService> {
    const { data } = await apiClient.post('/services', servicePayload(payload))
    return mapService(unwrapData<Record<string, unknown>>(data))
  },
  async update(id: string, payload: Omit<CourierService, 'id'>): Promise<CourierService> {
    const { data } = await apiClient.put(`/services/${id}`, servicePayload(payload))
    return mapService(unwrapData<Record<string, unknown>>(data))
  },
  async remove(id: string): Promise<void> {
    await apiClient.delete(`/services/${id}`)
  },
}

function servicePayload(service: Omit<CourierService, 'id'>) {
  return {
    name: service.name,
    status: service.active ? 'ACTIVE' : 'INACTIVE',
  }
}
