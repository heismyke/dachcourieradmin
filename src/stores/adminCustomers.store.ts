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
    create(payload: Omit<Customer, 'id'>) {
      this.items.unshift({ ...payload, id: `cus_${Date.now()}` })
    },
    update(id: string, payload: Omit<Customer, 'id'>) {
      this.items = this.items.map((customer) =>
        customer.id === id ? { ...payload, id } : customer,
      )
    },
    remove(id: string) {
      this.items = this.items.filter((customer) => customer.id !== id)
    },
  },
})
