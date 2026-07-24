import { defineStore } from 'pinia'
import { servicesApi } from '@/services/api/services.api'
export const useServicesStore = defineStore('services', {
  state: () => ({ items: [] as Awaited<ReturnType<typeof servicesApi.list>> }),
  actions: {
    async load() {
      this.items = await servicesApi.list()
    },
  },
})
