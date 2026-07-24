import { defineStore } from 'pinia'
import { adminApi } from '@/services/api/admin.api'
import type { ActivityItem, DashboardMetric } from '@/types/dashboard'

export const useAdminDashboardStore = defineStore('adminDashboard', {
  state: () => ({ metrics: [] as DashboardMetric[], activity: [] as ActivityItem[] }),
  actions: {
    async load() {
      const data = await adminApi.dashboard()
      this.metrics = data.metrics
      this.activity = data.activity
    },
  },
})
