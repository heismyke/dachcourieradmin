import { defineStore } from 'pinia'
import { bookingApi } from '@/services/api/booking.api'
import type { Booking } from '@/types/booking'

export const useAdminBookingsStore = defineStore('adminBookings', {
  state: () => ({ items: [] as Booking[], loaded: false }),
  actions: {
    async load() {
      if (this.loaded) return
      this.items = await bookingApi.list()
      this.loaded = true
    },
    async create(payload: Omit<Booking, 'id'>) {
      const booking = await bookingApi.create(payload)
      this.items.unshift(booking)
    },
    async update(id: string, payload: Omit<Booking, 'id'>) {
      const updated = await bookingApi.update(id, payload)
      this.items = this.items.map((booking) => (booking.id === id ? updated : booking))
    },
    async remove(id: string) {
      await bookingApi.remove(id)
      this.items = this.items.filter((booking) => booking.id !== id)
    },
  },
})
