import { apiClient, unwrapList } from './client'
import { mapQuote } from './mappers'
import type { Quote } from '@/types/quote'

export const quoteApi = {
  async list(): Promise<Quote[]> {
    const { data } = await apiClient.get('/quotes')
    return unwrapList<Record<string, unknown>>(data).map(mapQuote)
  },
}
