export const shipmentRiskLabel = (status: string) =>
  status === 'exception' ? 'Needs attention' : 'On route'
