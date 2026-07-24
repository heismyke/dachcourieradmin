export type AdminRole = 'admin' | 'operator' | 'support' | 'manager'

export interface AdminUser {
  id: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone?: string
  avatarUrl?: string
  initials: string
  role: AdminRole
  department?: string
  status: 'active' | 'disabled' | 'invited'
  timezone: string
  language: string
  lastLoginAt?: string
}

export interface AdminSession {
  token: string
  expiresAt: string
}

export interface AdminAuthState {
  user: AdminUser | null
  session: AdminSession | null
  permissions: string[]
  isRestoringSession: boolean
}

export interface StaffUser {
  id: string
  name: string
  email: string
  role: AdminRole
}
export interface StaffSession {
  token: string
  user: StaffUser
}
