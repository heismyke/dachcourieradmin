import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

export const requireStaffAuth = (
  _to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const auth = useAuthStore()
  auth
    .restoreSession()
    .then(() => {
      if (!auth.isAuthenticated) return next({ name: 'admin-login' })
      next()
    })
    .catch(() => next({ name: 'admin-login' }))
}
