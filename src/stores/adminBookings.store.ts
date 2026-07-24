import { defineStore } from 'pinia'
import { bookingApi } from '@/services/api/booking.api'
import type { Booking } from '@/types/booking'

export const useAdminBookingsStore = defineStore('adminBookings', {
  state: () => ({ items: [] as Booking[] }),
  actions: {
    async load() {
      this.items = await bookingApi.list()
    },
  },
})
