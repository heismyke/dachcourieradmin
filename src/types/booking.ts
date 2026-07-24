export type BookingStatus =
  'confirmed' | 'assigned' | 'collected' | 'in_transit' | 'delivered' | 'exception'
export interface Booking {
  id: string
  reference: string
  customer: string
  route: string
  status: BookingStatus
  driver: string
  service: string
  value: number
}
