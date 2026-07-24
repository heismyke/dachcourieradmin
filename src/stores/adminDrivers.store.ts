import { defineStore } from 'pinia'
import { drivers } from '@/mocks/drivers'
export const useAdminDriversStore = defineStore('adminDrivers', {
  state: () => ({ items: drivers }),
  actions: {
    async load() {
      this.items = drivers
    },
  },
})
