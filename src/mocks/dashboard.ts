import type { ActivityItem, DashboardMetric } from '@/types/dashboard'

export const metrics: DashboardMetric[] = [
  { label: 'Active shipments', value: '184', delta: '+12 today' },
  { label: 'On-time rate', value: '98.6%', delta: '+1.4%' },
  { label: 'Open quotes', value: '37', delta: '9 need follow-up' },
  { label: 'Exceptions', value: '4', delta: '-2 vs yesterday' },
]

export const activity: ActivityItem[] = [
  { id: 'a1', title: 'Driver assigned', detail: 'DACH-7K42QX assigned to Grace N.', time: '10:42' },
  { id: 'a2', title: 'Proof uploaded', detail: 'DACH-91LP8D completed in Bristol.', time: '10:18' },
  {
    id: 'a3',
    title: 'Quote accepted',
    detail: 'Business logistics quote Q-2034 accepted.',
    time: '09:51',
  },
]
