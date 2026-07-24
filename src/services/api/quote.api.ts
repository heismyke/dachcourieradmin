import { apiClient } from './client'
import { adminMock } from '@/services/mock/admin.mock'
import type { Quote } from '@/types/quote'

export const quoteApi = {
  async list(): Promise<Quote[]> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return adminMock.quotes()
    const { data } = await apiClient.get<Quote[]>('/quotes')
    return data
  },
}
