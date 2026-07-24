import { defineStore } from 'pinia'
import { trackingApi } from '@/services/api/tracking.api'
export const useTrackingStore = defineStore('tracking', {
  state: () => ({ live: [] as Awaited<ReturnType<typeof trackingApi.liveDeliveries>> }),
  actions: {
    async load() {
      this.live = await trackingApi.liveDeliveries()
    },
  },
})
