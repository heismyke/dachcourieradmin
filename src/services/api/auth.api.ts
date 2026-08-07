import { apiClient, unwrapData } from './client'
import { mapTeamMember, permissionsForRole } from './mappers'
import type { AdminSession, AdminUser } from '@/types/auth'

interface LoginResponse {
  session: AdminSession
  user: AdminUser
  permissions: string[]
}

export const authApi = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const { data } = await apiClient.post('/auth/login', { email, password })
    const payload = unwrapData<{ token: string; team_member: Record<string, unknown> }>(data)
    const user = mapTeamMember(payload.team_member)
    return {
      session: { token: payload.token, expiresAt: tokenExpiry(payload.token) },
      user,
      permissions: permissionsForRole(user.role),
    }
  },
  async logout(): Promise<void> {
    return
  },
  async currentUser(): Promise<AdminUser> {
    const { data } = await apiClient.get('/auth/me')
    return mapTeamMember(unwrapData<Record<string, unknown>>(data))
  },
  async updateProfile(payload: Partial<AdminUser>): Promise<AdminUser> {
    const current = await this.currentUser()
    const { data } = await apiClient.put(`/team/${current.id}`, {
      name: payload.fullName ?? current.fullName,
      email: payload.email ?? current.email,
      role: current.role,
      status: current.status === 'disabled' ? 'DISABLED' : 'ACTIVE',
    })
    return mapTeamMember(unwrapData<Record<string, unknown>>(data))
  },
  async changePassword(): Promise<void> {
    return
  },
}

function tokenExpiry(token: string): string {
  const [, payload] = token.split('.')
  if (!payload) return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  try {
    const claims = JSON.parse(window.atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as {
      exp?: number
    }
    return new Date((claims.exp ?? Math.floor(Date.now() / 1000) + 86400) * 1000).toISOString()
  } catch {
    return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  }
}
