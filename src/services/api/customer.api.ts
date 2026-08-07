import { apiClient, unwrapData, unwrapList } from './client'
import { mapCustomer } from './mappers'
import type { Customer } from '@/types/customer'

export const customerApi = {
  async list(): Promise<Customer[]> {
    const { data } = await apiClient.get('/customers')
    return unwrapList<Record<string, unknown>>(data).map(mapCustomer)
  },
  async create(payload: Omit<Customer, 'id'>): Promise<Customer> {
    const { data } = await apiClient.post('/customers', customerPayload(payload))
    return mapCustomer(unwrapData<Record<string, unknown>>(data))
  },
  async update(id: string, payload: Omit<Customer, 'id'>): Promise<Customer> {
    const { data } = await apiClient.put(`/customers/${id}`, customerPayload(payload))
    return mapCustomer(unwrapData<Record<string, unknown>>(data))
  },
  async remove(id: string): Promise<void> {
    await apiClient.delete(`/customers/${id}`)
  },
}

function customerPayload(customer: Omit<Customer, 'id'>) {
  return {
    full_name: customer.name,
    email: customer.email,
    company_name: customer.company,
  }
}
