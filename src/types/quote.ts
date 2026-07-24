export interface Quote {
  id: string
  customer: string
  route: string
  service: string
  price: number
  status: 'draft' | 'sent' | 'accepted' | 'expired'
}
