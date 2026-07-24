import { apiClient } from './client'
import { adminMock } from '@/services/mock/admin.mock'
import type { Booking } from '@/types/booking'

export const bookingApi = {
  async list(): Promise<Booking[]> {
    if (import.meta.env.VITE_USE_MOCK_API !== 'false') return adminMock.bookings()
    const { data } = await apiClient.get<Booking[]>('/bookings')
    return data
  },
}
