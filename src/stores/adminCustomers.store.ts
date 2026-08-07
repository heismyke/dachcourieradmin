import { defineStore } from 'pinia'
import { customerApi } from '@/services/api/customer.api'
import type { Customer } from '@/types/customer'
export const useAdminCustomersStore = defineStore('adminCustomers', {
  state: () => ({ items: [] as Customer[], loaded: false }),
  actions: {
    async load() {
      if (this.loaded) return
      this.items = await customerApi.list()
      this.loaded = true
    },
    async create(payload: Omit<Customer, 'id'>) {
      const customer = await customerApi.create(payload)
      this.items.unshift(customer)
    },
    async update(id: string, payload: Omit<Customer, 'id'>) {
      const updated = await customerApi.update(id, payload)
      this.items = this.items.map((customer) => (customer.id === id ? updated : customer))
    },
    async remove(id: string) {
      await customerApi.remove(id)
      this.items = this.items.filter((customer) => customer.id !== id)
    },
  },
})
