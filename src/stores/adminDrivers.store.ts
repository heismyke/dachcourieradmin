import { defineStore } from 'pinia'
import { driverApi } from '@/services/api/driver.api'
import type { Driver } from '@/types/driver'
export const useAdminDriversStore = defineStore('adminDrivers', {
  state: () => ({ items: [] as Driver[], loaded: false }),
  actions: {
    async load() {
      if (this.loaded) return
      this.items = await driverApi.list()
      this.loaded = true
    },
    async create(payload: Omit<Driver, 'id'>) {
      const driver = await driverApi.create(payload)
      this.items.unshift(driver)
    },
    async update(id: string, payload: Omit<Driver, 'id'>) {
      const updated = await driverApi.update(id, payload)
      this.items = this.items.map((driver) => (driver.id === id ? updated : driver))
    },
    async remove(id: string) {
      await driverApi.remove(id)
      this.items = this.items.filter((driver) => driver.id !== id)
    },
  },
})
