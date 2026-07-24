import type { AdminSession, AdminUser } from '@/types/auth'

const mockAdminUser: AdminUser = {
  id: 'staff_1',
  firstName: 'Michael',
  lastName: 'Shekwolo',
  fullName: 'Michael Shekwolo',
  email: 'michael@dachcourierservices.co.uk',
  phone: '+44 20 7946 0184',
  initials: 'MS',
  role: 'manager',
  department: 'Operations',
  status: 'active',
  timezone: 'Europe/London',
  language: 'English',
  lastLoginAt: '2026-07-18T06:24:00.000Z',
}

const createSession = (): AdminSession => ({
  token: 'mock-staff-session',
  expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
})

export const loginMockStaff = async (email: string) => {
  await new Promise((resolve) => setTimeout(resolve, 120))
  const user = email ? { ...mockAdminUser, email } : mockAdminUser
  return {
    session: createSession(),
    user,
    permissions: [
      'bookings:manage',
      'customers:read',
      'drivers:manage',
      'pricing:manage',
      'settings:manage',
    ],
  }
}

export const getMockCurrentUser = async () => {
  await new Promise((resolve) => setTimeout(resolve, 80))
  return mockAdminUser
}
