import type { Booking } from '@/types/booking'

export const bookings: Booking[] = [
  {
    id: 'bk_1001',
    reference: 'DACH-7K42QX',
    customer: 'Avery Stone',
    route: 'Manchester to London',
    status: 'in_transit',
    driver: 'Grace Nolan',
    service: 'Same Day',
    value: 68,
  },
  {
    id: 'bk_1002',
    reference: 'DACH-91LP8D',
    customer: 'Mira Patel',
    route: 'Leeds to Bristol',
    status: 'delivered',
    driver: 'Owen Reed',
    service: 'Next Day',
    value: 18,
  },
  {
    id: 'bk_1003',
    reference: 'DACH-62RW1A',
    customer: 'Northline Labs',
    route: 'Birmingham to Cardiff',
    status: 'assigned',
    driver: 'Imani Clarke',
    service: 'Scheduled',
    value: 42,
  },
]
