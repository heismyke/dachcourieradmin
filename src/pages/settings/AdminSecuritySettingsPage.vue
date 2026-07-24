<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Security</h1>
        <p class="muted">Manage password, sessions, and planned security controls.</p>
      </div>
    </div>

    <div class="grid security-grid">
      <section class="card panel">
        <h2>Change password</h2>
        <AppInput v-model="currentPassword" label="Current password" type="password" />
        <AppInput v-model="newPassword" label="New password" type="password" />
        <AppButton @click="changePassword">Update password</AppButton>
      </section>

      <section class="card panel">
        <h2>Current sessions</h2>
        <p class="muted">This browser session is active. Session management is mocked locally.</p>
        <AppButton variant="secondary" @click="logout">Sign out from this device</AppButton>
        <AppButton variant="secondary">Sign out from other devices</AppButton>
      </section>

      <section class="card panel">
        <h2>Two-factor authentication</h2>
        <p class="muted">Planned functionality. Two-factor authentication is not active yet.</p>
      </section>

      <section class="card panel">
        <h2>Recent login activity</h2>
        <p>Today, 06:24 from London operations network.</p>
        <p class="muted">Mock activity for frontend validation.</p>
      </section>

      <section class="card panel">
        <h2>Recovery options</h2>
        <p class="muted">Planned functionality. Recovery contacts are not configured yet.</p>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const router = useRouter()
const currentPassword = ref('')
const newPassword = ref('')
const changePassword = () => auth.changePassword()
const logout = async () => {
  await auth.logout()
  await router.replace({ name: 'admin-login' })
}
</script>

<style scoped>
.security-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.panel {
  display: grid;
  gap: 14px;
  padding: 20px;
  align-content: start;
}
@media (max-width: 900px) {
  .security-grid {
    grid-template-columns: 1fr;
  }
}
</style>
