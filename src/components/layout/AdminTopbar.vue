<template>
  <header class="topbar">
    <div>
      <strong>Operations control</strong>
      <p class="muted">Live courier management</p>
    </div>
    <div class="topbar-actions">
      <label class="search">
        <Search :size="16" />
        <input placeholder="Search" aria-label="Search admin" />
      </label>
      <button class="icon-button" type="button" aria-label="View notifications">
        <Bell :size="18" />
      </button>
      <AppButton variant="secondary">Quick create</AppButton>

      <div ref="menuRoot" class="profile-menu">
        <button
          ref="trigger"
          class="profile-trigger"
          type="button"
          aria-haspopup="menu"
          :aria-expanded="isOpen"
          @click="toggleMenu"
          @keydown.enter.prevent="openMenu"
          @keydown.space.prevent="openMenu"
          @keydown.escape.prevent="closeMenu"
        >
          <span class="avatar">{{ userInitials }}</span>
          <span class="profile-copy">
            <strong>{{ userName }}</strong>
            <span>{{ userRole }}</span>
          </span>
          <ChevronDown :size="16" />
        </button>

        <Transition name="dropdown">
          <div
            v-if="isOpen"
            ref="floating"
            class="dropdown"
            :style="floatingStyles"
            role="menu"
            @keydown.escape.prevent="closeMenu"
          >
            <div class="dropdown-head">
              <strong>{{ userName }}</strong>
              <span>{{ userRole }}</span>
              <small>{{ auth.user?.email }}</small>
            </div>
            <RouterLink role="menuitem" to="/profile" @click="closeMenu">View profile</RouterLink>
            <RouterLink role="menuitem" to="/settings/account" @click="closeMenu">
              Account settings
            </RouterLink>
            <RouterLink role="menuitem" to="/settings/security" @click="closeMenu">
              Security
            </RouterLink>
            <RouterLink role="menuitem" to="/settings/notifications" @click="closeMenu">
              Notification preferences
            </RouterLink>
            <button
              class="signout"
              type="button"
              role="menuitem"
              aria-label="Sign out of Dach Courier Admin"
              @click="logout"
            >
              <LogOut :size="16" />
              Sign out
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </header>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import { Bell, ChevronDown, LogOut, Search } from 'lucide-vue-next'
import AppButton from '@/components/common/AppButton.vue'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const router = useRouter()
const isOpen = ref(false)
const trigger = ref<HTMLButtonElement | null>(null)
const menuRoot = ref<HTMLElement | null>(null)
const floating = ref<HTMLElement | null>(null)

const { floatingStyles } = useFloating(trigger, floating, {
  placement: 'bottom-end',
  whileElementsMounted: autoUpdate,
  middleware: [offset(8), flip(), shift({ padding: 12 })],
})

const userName = computed(() => auth.user?.fullName ?? 'Admin user')
const userInitials = computed(() => auth.user?.initials ?? 'AD')
const userRole = computed(() => {
  if (!auth.user) return 'Operations'
  if (auth.user.role === 'manager') return 'Operations Manager'
  return auth.user.role
})

const openMenu = () => {
  isOpen.value = true
}
const closeMenu = () => {
  isOpen.value = false
  trigger.value?.focus()
}
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
const logout = async () => {
  await auth.logout()
  await router.replace({ name: 'admin-login' })
}

onClickOutside(menuRoot, () => {
  isOpen.value = false
})
</script>
<style scoped>
.topbar {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-line);
  background: rgb(246 248 246 / 85%);
  backdrop-filter: blur(10px);
  padding: 0 24px;
}
.topbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.topbar > div:first-child strong {
  font-weight: var(--font-weight-semibold);
}
.topbar > div:first-child p {
  font-weight: var(--font-weight-regular);
}
.search {
  min-height: 40px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  padding: 0 12px;
  color: var(--color-muted);
}
.search input {
  width: 180px;
  border: 0;
  outline: 0;
  background: transparent;
}
.icon-button {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  color: var(--color-muted);
  cursor: pointer;
}
.profile-menu {
  position: relative;
}
.profile-trigger {
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  padding: 4px 10px 4px 5px;
  cursor: pointer;
}
.profile-trigger:focus-visible,
.dropdown a:focus-visible,
.dropdown button:focus-visible,
.icon-button:focus-visible {
  outline: 3px solid rgb(38 115 199 / 28%);
  outline-offset: 2px;
}
.avatar {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: var(--dach-navy-900);
  color: #fff;
  font-size: 0.82rem;
  font-weight: var(--font-weight-semibold);
}
.profile-copy {
  display: grid;
  gap: 1px;
  text-align: left;
}
.profile-copy strong {
  font-size: 0.9rem;
  font-weight: var(--font-weight-semibold);
}
.profile-copy span {
  color: var(--color-muted);
  font-size: 0.78rem;
  font-weight: var(--font-weight-regular);
  text-transform: capitalize;
}
.dropdown {
  width: 292px;
  display: grid;
  gap: 4px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  box-shadow: var(--dach-shadow-md);
  padding: 8px;
  z-index: 30;
}
.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 180ms var(--dach-motion-ease),
    transform 180ms var(--dach-motion-ease);
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: scale(0.98) translateY(-4px);
}
.dropdown-head {
  display: grid;
  gap: 3px;
  border-bottom: 1px solid var(--color-line);
  padding: 10px 10px 12px;
}
.dropdown-head strong {
  font-weight: var(--font-weight-semibold);
}
.dropdown-head span {
  color: var(--color-muted);
  font-size: 0.88rem;
  font-weight: var(--font-weight-regular);
  text-transform: capitalize;
}
.dropdown-head small {
  color: var(--color-muted);
  font-weight: var(--font-weight-regular);
}
.dropdown a,
.dropdown button {
  min-height: 38px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--color-ink);
  font-weight: var(--font-weight-medium);
  padding: 0 10px;
  text-align: left;
  cursor: pointer;
}
.dropdown a:hover,
.dropdown button:hover {
  background: var(--color-soft);
}
.signout {
  margin-top: 6px;
  border-top: 1px solid var(--color-line) !important;
  color: var(--dach-danger-700) !important;
}
@media (max-width: 820px) {
  .topbar {
    padding: 0 14px;
  }
  .search,
  .topbar-actions > .button,
  .profile-copy {
    display: none;
  }
}
</style>
