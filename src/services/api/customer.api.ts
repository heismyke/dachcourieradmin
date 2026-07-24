import { apiClient } from './client'
import { adminMock } from '@/services/mock/admin.mock'
import type { Customer } from '@/types/customer'

export const customerApi = {
  async list(): Promise<Customer[]> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return adminMock.customers()
    const { data } = await apiClient.get<Customer[]>('/customers')
    return data
  },
}
