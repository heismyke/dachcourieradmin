import { apiClient, unwrapData, unwrapList } from './client'
import { mapDriver } from './mappers'
import type { Driver } from '@/types/driver'

export const driverApi = {
  async list(): Promise<Driver[]> {
    const { data } = await apiClient.get('/drivers')
    return unwrapList<Record<string, unknown>>(data).map(mapDriver)
  },
  async create(payload: Omit<Driver, 'id'>): Promise<Driver> {
    const { data } = await apiClient.post('/drivers', driverPayload(payload))
    return mapDriver(unwrapData<Record<string, unknown>>(data))
  },
  async update(id: string, payload: Omit<Driver, 'id'>): Promise<Driver> {
    const { data } = await apiClient.put(`/drivers/${id}`, driverPayload(payload))
    return mapDriver(unwrapData<Record<string, unknown>>(data))
  },
  async remove(id: string): Promise<void> {
    await apiClient.delete(`/drivers/${id}`)
  },
}

function driverPayload(driver: Omit<Driver, 'id'>) {
  return {
    full_name: driver.name,
    vehicle_type: driver.vehicle,
    status: driver.status === 'available' ? 'AVAILABLE' : driver.status === 'assigned' ? 'BUSY' : 'OFFLINE',
    license_number: driver.licenseNumber,
  }
}
