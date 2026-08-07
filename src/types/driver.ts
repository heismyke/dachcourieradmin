export interface Driver {
  id: string
  name: string
  area: string
  status: 'available' | 'assigned' | 'offline'
  vehicle: string
  licenseNumber?: string
}
