<template>
  <aside class="sidebar">
    <RouterLink to="/" class="brand">Dach Admin</RouterLink>
    <nav>
      <RouterLink v-for="item in adminNavigation" :key="item.to" :to="item.to"
        ><component :is="item.icon" :size="17" />{{ item.label }}</RouterLink
      >
    </nav>
    <footer class="sidebar-user">
      <RouterLink to="/profile" class="user-summary">
        <span class="avatar">{{ auth.user?.initials ?? 'AD' }}</span>
        <span>
          <strong>{{ auth.user?.fullName ?? 'Admin user' }}</strong>
          <small>{{ roleLabel }}</small>
        </span>
      </RouterLink>
      <button type="button" aria-label="Sign out of Dach Courier Admin" @click="logout">
        <LogOut :size="16" />
        Sign out
      </button>
    </footer>
  </aside>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { LogOut } from 'lucide-vue-next'
import { adminNavigation } from '@/constants/adminNavigation'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const router = useRouter()
const roleLabel = computed(() => {
  if (!auth.user) return 'Operations'
  if (auth.user.role === 'manager') return 'Operations Manager'
  return auth.user.role
})
const logout = async () => {
  await auth.logout()
  await router.replace({ name: 'admin-login' })
}
</script>
<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  background: #fff;
  border-right: 1px solid var(--color-line);
  padding: 18px;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 18px;
}
.brand {
  display: flex;
  gap: 10px;
  align-items: center;
  font-weight: var(--font-weight-semibold);
}
nav {
  display: grid;
  gap: 4px;
  align-content: start;
}
nav a {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 9px 10px;
  border-radius: 6px;
  color: var(--color-muted);
  font-weight: var(--font-weight-medium);
}
.router-link-active {
  background: var(--color-soft);
  color: var(--color-ink);
  font-weight: var(--font-weight-semibold);
}
.sidebar-user {
  display: grid;
  gap: 10px;
  border-top: 1px solid var(--color-line);
  padding-top: 14px;
}
.user-summary {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: center;
  border-radius: 8px;
  padding: 8px;
}
.avatar {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: var(--dach-navy-900);
  color: #fff;
  font-size: 0.82rem;
  font-weight: var(--font-weight-semibold);
}
.user-summary span:last-child {
  display: grid;
  gap: 2px;
}
.user-summary strong {
  font-size: 0.9rem;
  font-weight: var(--font-weight-semibold);
}
.user-summary small {
  color: var(--color-muted);
  font-weight: var(--font-weight-regular);
}
.sidebar-user button {
  min-height: 38px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: #fff;
  color: var(--dach-danger-700);
  padding: 0 10px;
  cursor: pointer;
}
</style>
