import { metrics, activity } from '@/mocks/dashboard'
import { bookings } from '@/mocks/bookings'
import { customers } from '@/mocks/customers'
import { drivers } from '@/mocks/drivers'
import { quotes } from '@/mocks/quotes'
import { services } from '@/mocks/services'
import { liveDeliveries } from '@/mocks/tracking'

export const adminMock = {
  dashboard: async () => ({ metrics, activity }),
  bookings: async () => bookings,
  customers: async () => customers,
  drivers: async () => drivers,
  quotes: async () => quotes,
  services: async () => services,
  liveDeliveries: async () => liveDeliveries,
}
