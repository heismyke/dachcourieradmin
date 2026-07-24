import { bookings } from '@/mocks/bookings'
export const updateMockBookingStatus = async (id: string, status: string) =>
  bookings.map((booking) => (booking.id === id ? { ...booking, status } : booking))
