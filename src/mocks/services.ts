import type { CourierService } from '@/types/service'

export const services: CourierService[] = [
  { id: 'svc_1', name: 'Same Day Courier', active: true, basePrice: 29, sla: 'Same business day' },
  { id: 'svc_2', name: 'Next Day Delivery', active: true, basePrice: 11, sla: 'Next business day' },
  { id: 'svc_3', name: 'Business Logistics', active: true, basePrice: 49, sla: 'Contract SLA' },
]
