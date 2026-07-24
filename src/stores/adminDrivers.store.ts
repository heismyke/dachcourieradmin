import { defineStore } from 'pinia'
import { drivers } from '@/mocks/drivers'
import type { Driver } from '@/types/driver'
export const useAdminDriversStore = defineStore('adminDrivers', {
  state: () => ({ items: [] as Driver[], loaded: false }),
  actions: {
    async load() {
      if (this.loaded) return
      this.items = [...drivers]
      this.loaded = true
    },
    create(payload: Omit<Driver, 'id'>) {
      this.items.unshift({ ...payload, id: `drv_${Date.now()}` })
    },
    update(id: string, payload: Omit<Driver, 'id'>) {
      this.items = this.items.map((driver) => (driver.id === id ? { ...payload, id } : driver))
    },
    remove(id: string) {
      this.items = this.items.filter((driver) => driver.id !== id)
    },
  },
})
