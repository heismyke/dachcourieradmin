import { defineStore } from 'pinia'
import { authApi } from '@/services/api/auth.api'
import type { AdminAuthState, AdminSession, AdminUser } from '@/types/auth'

const SESSION_KEY = 'dach-admin-session'
const USER_KEY = 'dach-admin-user'
const PERMISSIONS_KEY = 'dach-admin-permissions'

const readJson = <T>(key: string): T | null => {
  const value = window.localStorage.getItem(key)
  return value ? (JSON.parse(value) as T) : null
}

const clearSensitiveStorage = () => {
  window.localStorage.removeItem(SESSION_KEY)
  window.localStorage.removeItem(USER_KEY)
  window.localStorage.removeItem(PERMISSIONS_KEY)
  window.sessionStorage.removeItem('dach-admin-cache')
}

export const useAuthStore = defineStore('auth', {
  state: (): AdminAuthState & { loading: boolean } => ({
    user: null,
    session: null,
    permissions: [],
    isRestoringSession: false,
    loading: false,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.session?.token && state.user),
  },
  actions: {
    async login(email: string, password: string) {
      this.loading = true
      try {
        const { session, user, permissions } = await authApi.login(email, password)
        this.session = session
        this.user = user
        this.permissions = permissions
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
        window.localStorage.setItem(USER_KEY, JSON.stringify(user))
        window.localStorage.setItem(PERMISSIONS_KEY, JSON.stringify(permissions))
      } finally {
        this.loading = false
      }
    },
    async logout() {
      await authApi.logout()
      this.session = null
      this.user = null
      this.permissions = []
      clearSensitiveStorage()
    },
    async restoreSession() {
      this.isRestoringSession = true
      try {
        const session = readJson<AdminSession>(SESSION_KEY)
        const user = readJson<AdminUser>(USER_KEY)
        const permissions = readJson<string[]>(PERMISSIONS_KEY) ?? []

        if (!session || !user) return
        if (new Date(session.expiresAt).getTime() <= Date.now()) {
          clearSensitiveStorage()
          return
        }

        this.session = session
        this.user = user
        this.permissions = permissions
        await this.fetchCurrentUser()
      } finally {
        this.isRestoringSession = false
      }
    },
    async fetchCurrentUser() {
      if (!this.session) return
      const user = await authApi.currentUser()
      this.user = user
      window.localStorage.setItem(USER_KEY, JSON.stringify(user))
    },
    async updateProfile(payload: Partial<AdminUser>) {
      const user = await authApi.updateProfile(payload)
      this.user = user
      window.localStorage.setItem(USER_KEY, JSON.stringify(user))
    },
    async changePassword() {
      await authApi.changePassword()
    },
  },
})
