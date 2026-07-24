import { defineStore } from 'pinia'
import { customerApi } from '@/services/api/customer.api'
import type { Customer } from '@/types/customer'
export const useAdminCustomersStore = defineStore('adminCustomers', {
  state: () => ({ items: [] as Customer[] }),
  actions: {
    async load() {
      this.items = await customerApi.list()
    },
  },
})
