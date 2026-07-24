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
    create(payload: Omit<CourierService, 'id'>) {
      this.items.unshift({ ...payload, id: `svc_${Date.now()}` })
    },
    update(id: string, payload: Omit<CourierService, 'id'>) {
      this.items = this.items.map((service) => (service.id === id ? { ...payload, id } : service))
    },
    remove(id: string) {
      this.items = this.items.filter((service) => service.id !== id)
    },
  },
})
