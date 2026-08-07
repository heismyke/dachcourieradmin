import { apiClient, unwrapData, unwrapList } from './client'
import { mapBooking } from './mappers'
import type { Booking } from '@/types/booking'

export const bookingApi = {
  async list(): Promise<Booking[]> {
    const { data } = await apiClient.get('/bookings')
    return unwrapList<Record<string, unknown>>(data).map(mapBooking)
  },
  async create(payload: Omit<Booking, 'id'>): Promise<Booking> {
    const { data } = await apiClient.post('/bookings', bookingPayload(payload))
    return mapBooking(unwrapData<Record<string, unknown>>(data))
  },
  async update(id: string, payload: Omit<Booking, 'id'>): Promise<Booking> {
    const { data } = await apiClient.put(`/bookings/${id}`, bookingPayload(payload))
    return mapBooking(unwrapData<Record<string, unknown>>(data))
  },
  async remove(id: string): Promise<void> {
    await apiClient.delete(`/bookings/${id}`)
  },
}

function bookingPayload(booking: Omit<Booking, 'id'>) {
  const [pickup = booking.route, dropoff = booking.route] = booking.route.split('->').map((part) => part.trim())
  return {
    customer_id: booking.customer,
    service_id: booking.service,
    pickup_address: pickup,
    dropoff_address: dropoff,
    pickup_date: new Date().toISOString(),
    status: booking.status === 'assigned' ? 'ASSIGNED' : booking.status === 'delivered' ? 'DELIVERED' : 'CONFIRMED',
    total_price: booking.value,
    notes: booking.reference,
  }
}
