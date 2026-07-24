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
    create(payload: Omit<Booking, 'id'>) {
      this.items.unshift({ ...payload, id: `bk_${Date.now()}` })
    },
    update(id: string, payload: Omit<Booking, 'id'>) {
      this.items = this.items.map((booking) => (booking.id === id ? { ...payload, id } : booking))
    },
    remove(id: string) {
      this.items = this.items.filter((booking) => booking.id !== id)
    },
  },
})
