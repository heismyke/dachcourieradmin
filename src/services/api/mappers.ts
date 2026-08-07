import type { AdminRole, AdminUser } from '@/types/auth'
import type { Booking, BookingStatus } from '@/types/booking'
import type { Customer } from '@/types/customer'
import type { DashboardMetric, ActivityItem } from '@/types/dashboard'
import type { Driver } from '@/types/driver'
import type { Quote } from '@/types/quote'
import type { CourierService } from '@/types/service'
import { valueOf } from './client'

type BackendRecord = Record<string, unknown>

const text = (record: BackendRecord, ...keys: string[]) => valueOf<string>(record, ...keys) ?? ''
const number = (record: BackendRecord, ...keys: string[]) => Number(valueOf<number | string>(record, ...keys) ?? 0)

export function mapTeamMember(record: BackendRecord): AdminUser {
  const fullName = text(record, 'name', 'Name', 'full_name', 'FullName')
  const [firstName = fullName, ...rest] = fullName.split(' ').filter(Boolean)
  return {
    id: text(record, 'id', 'ID'),
    firstName,
    lastName: rest.join(' '),
    fullName,
    email: text(record, 'email', 'Email'),
    initials: fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join(''),
    role: mapRole(text(record, 'role', 'Role')),
    status: text(record, 'status', 'Status') === 'DISABLED' ? 'disabled' : 'active',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
  }
}

export function permissionsForRole(role: AdminRole): string[] {
  if (role === 'admin' || role === 'manager') return ['admin:all']
  if (role === 'operator') return ['bookings:write', 'drivers:write', 'deliveries:write']
  return ['customers:write', 'reviews:write', 'support:write']
}

export function mapCustomer(record: BackendRecord): Customer {
  return {
    id: text(record, 'id', 'ID'),
    name: text(record, 'full_name', 'FullName', 'name'),
    email: text(record, 'email', 'Email'),
    company: text(record, 'company_name', 'CompanyName'),
    bookings: number(record, 'bookings', 'Bookings'),
    spend: number(record, 'spend', 'Spend'),
  }
}

export function mapBooking(record: BackendRecord): Booking {
  const pickup = text(record, 'pickup_address', 'PickupAddress')
  const dropoff = text(record, 'dropoff_address', 'DropoffAddress')
  return {
    id: text(record, 'id', 'ID'),
    reference: text(record, 'reference', 'Reference') || text(record, 'id', 'ID').slice(0, 8),
    customer: text(record, 'customer', 'Customer', 'customer_id', 'CustomerID'),
    route: [pickup, dropoff].filter(Boolean).join(' -> '),
    status: mapBookingStatus(text(record, 'status', 'Status')),
    driver: text(record, 'driver', 'Driver', 'driver_id', 'DriverID'),
    service: text(record, 'service', 'Service', 'service_id', 'ServiceID'),
    value: number(record, 'total_price', 'TotalPrice', 'value'),
  }
}

export function mapDriver(record: BackendRecord): Driver {
  return {
    id: text(record, 'id', 'ID'),
    name: text(record, 'full_name', 'FullName', 'name'),
    area: text(record, 'city', 'City', 'area'),
    status: mapDriverStatus(text(record, 'status', 'Status')),
    vehicle: [text(record, 'vehicle_type', 'VehicleType'), text(record, 'vehicle_plate', 'VehiclePlate')]
      .filter(Boolean)
      .join(' '),
    licenseNumber: text(record, 'license_number', 'LicenseNumber'),
  }
}

export function mapQuote(record: BackendRecord): Quote {
  const pickup = text(record, 'pickup_address', 'PickupAddress')
  const dropoff = text(record, 'dropoff_address', 'DropoffAddress')
  return {
    id: text(record, 'id', 'ID'),
    customer: text(record, 'customer', 'Customer', 'customer_id', 'CustomerID'),
    route: [pickup, dropoff].filter(Boolean).join(' -> '),
    service: text(record, 'service', 'Service', 'service_id', 'ServiceID'),
    price: number(record, 'total_price', 'TotalPrice', 'price'),
    status: mapQuoteStatus(text(record, 'status', 'Status')),
  }
}

export function mapService(record: BackendRecord): CourierService {
  return {
    id: text(record, 'id', 'ID'),
    name: text(record, 'name', 'Name'),
    active: text(record, 'status', 'Status') !== 'INACTIVE',
    basePrice: number(record, 'base_price', 'BasePrice'),
    sla: text(record, 'sla', 'SLA'),
  }
}

export function mapDelivery(record: BackendRecord) {
  const lat = text(record, 'current_latitude', 'CurrentLatitude')
  const lon = text(record, 'current_longitude', 'CurrentLongitude')
  return {
    reference: text(record, 'booking_id', 'BookingID') || text(record, 'id', 'ID').slice(0, 8),
    driver: text(record, 'driver_id', 'DriverID'),
    location: [lat, lon].filter(Boolean).join(', '),
    eta: text(record, 'eta', 'ETA'),
    status: text(record, 'status', 'Status'),
  }
}

export function mapDashboard(record: BackendRecord): { metrics: DashboardMetric[]; activity: ActivityItem[] } {
  return {
    metrics: [
      { label: 'Customers', value: String(number(record, 'total_customers', 'TotalCustomers')), delta: 'Live' },
      { label: 'Bookings', value: String(number(record, 'total_bookings', 'TotalBookings')), delta: `${number(record, 'pending_bookings', 'PendingBookings')} pending` },
      { label: 'Active deliveries', value: String(number(record, 'active_deliveries', 'ActiveDeliveries')), delta: `${number(record, 'available_drivers', 'AvailableDrivers')} drivers available` },
      { label: 'Revenue today', value: `£${number(record, 'revenue_today', 'RevenueToday').toFixed(2)}`, delta: 'Delivered bookings' },
    ],
    activity: [],
  }
}

export function mapAuditLog(record: BackendRecord): ActivityItem {
  const entity = text(record, 'entity', 'Entity')
  return {
    id: text(record, 'id', 'ID'),
    title: text(record, 'action', 'Action'),
    detail: entity ? `${entity} ${text(record, 'entity_id', 'EntityID')}` : text(record, 'ip_address', 'IPAddress'),
    time: text(record, 'created_at', 'CreatedAt'),
  }
}

function mapRole(value: string): AdminRole {
  if (value === 'DISPATCHER') return 'operator'
  if (value === 'CUSTOMER_SUPPORT') return 'support'
  if (value === 'FINANCE') return 'manager'
  return 'admin'
}

function mapBookingStatus(value: string): BookingStatus {
  if (value === 'ASSIGNED') return 'assigned'
  if (value === 'PICKED_UP') return 'collected'
  if (value === 'IN_TRANSIT') return 'in_transit'
  if (value === 'DELIVERED') return 'delivered'
  if (value === 'CANCELLED') return 'exception'
  return 'confirmed'
}

function mapDriverStatus(value: string): Driver['status'] {
  if (value === 'AVAILABLE') return 'available'
  if (value === 'BUSY') return 'assigned'
  return 'offline'
}

function mapQuoteStatus(value: string): Quote['status'] {
  if (value === 'SENT') return 'sent'
  if (value === 'ACCEPTED') return 'accepted'
  if (value === 'EXPIRED' || value === 'REJECTED') return 'expired'
  return 'draft'
}
