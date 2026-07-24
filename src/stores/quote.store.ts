import { defineStore } from 'pinia'
import { quoteApi } from '@/services/api/quote.api'
export const useQuoteStore = defineStore('quotes', {
  state: () => ({ items: [] as Awaited<ReturnType<typeof quoteApi.list>> }),
  actions: {
    async load() {
      this.items = await quoteApi.list()
    },
  },
})
