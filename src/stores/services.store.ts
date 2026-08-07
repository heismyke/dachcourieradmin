import { defineStore } from 'pinia'
import { servicesApi } from '@/services/api/services.api'
import type { CourierService } from '@/types/service'
export const useServicesStore = defineStore('services', {
  state: () => ({ items: [] as CourierService[], loaded: false }),
  actions: {
    async load() {
      if (this.loaded) return
      this.items = await servicesApi.list()
      this.loaded = true
    },
    async create(payload: Omit<CourierService, 'id'>) {
      const service = await servicesApi.create(payload)
      this.items.unshift(service)
    },
    async update(id: string, payload: Omit<CourierService, 'id'>) {
      const updated = await servicesApi.update(id, payload)
      this.items = this.items.map((service) => (service.id === id ? updated : service))
    },
    async remove(id: string) {
      await servicesApi.remove(id)
      this.items = this.items.filter((service) => service.id !== id)
    },
  },
})
