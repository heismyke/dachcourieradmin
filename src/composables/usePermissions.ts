import { useAuthStore } from '@/stores/auth.store'
export const usePermissions = () => {
  const auth = useAuthStore()
  return {
    can: (permission: string) =>
      auth.user?.role === 'admin' ||
      auth.user?.role === 'manager' ||
      auth.permissions.includes(permission) ||
      permission === 'read',
  }
}
