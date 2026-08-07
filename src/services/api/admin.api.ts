import { apiClient, unwrapData, unwrapList } from './client'
import { mapAuditLog, mapDashboard } from './mappers'

export const adminApi = {
  async dashboard() {
    const [{ data: dashboard }, { data: auditLogs }] = await Promise.all([
      apiClient.get('/dashboard'),
      apiClient.get('/audit-logs?page=1&page_size=8'),
    ])
    const mapped = mapDashboard(unwrapData<Record<string, unknown>>(dashboard))
    mapped.activity = unwrapList<Record<string, unknown>>(auditLogs).map(mapAuditLog)
    return mapped
  },
}
