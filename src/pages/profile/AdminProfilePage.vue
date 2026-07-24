<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Profile</h1>
        <p class="muted">Manage your Dach Courier staff profile.</p>
      </div>
      <AppButton>Save changes</AppButton>
    </div>

    <div class="profile-grid">
      <aside class="card profile-card">
        <div class="avatar">{{ auth.user?.initials }}</div>
        <h2>{{ auth.user?.fullName }}</h2>
        <p>{{ auth.user?.email }}</p>
        <AppBadge>{{ auth.user?.status }}</AppBadge>
      </aside>

      <form class="card details">
        <AppInput v-model="form.fullName" label="Full name" />
        <AppInput v-model="form.phone" label="Phone number" />
        <label class="field">
          <span>Profile photo</span>
          <button class="upload" type="button">Upload placeholder</button>
        </label>
        <AppSelect v-model="form.timezone" label="Time zone">
          <option>Europe/London</option>
          <option>Africa/Lagos</option>
          <option>UTC</option>
        </AppSelect>
        <AppSelect v-model="form.language" label="Preferred language">
          <option>English</option>
          <option>French</option>
        </AppSelect>
        <AppInput :model-value="auth.user?.email" label="Work email" readonly />
        <AppInput :model-value="roleLabel" label="Role" readonly />
        <AppInput :model-value="auth.user?.department" label="Department" readonly />
        <AppInput :model-value="auth.user?.status" label="Account status" readonly />
        <AppInput :model-value="lastLogin" label="Last login" readonly />
      </form>
    </div>
    <p class="muted">Email and role changes require an authorised administrator.</p>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import AppBadge from '@/components/common/AppBadge.vue'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'
import AppSelect from '@/components/common/AppSelect.vue'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const roleLabel = computed(() =>
  auth.user?.role === 'manager' ? 'Operations Manager' : auth.user?.role,
)
const lastLogin = computed(() =>
  auth.user?.lastLoginAt ? new Date(auth.user.lastLoginAt).toLocaleString() : 'Not available',
)
const form = reactive({
  fullName: auth.user?.fullName ?? '',
  phone: auth.user?.phone ?? '',
  timezone: auth.user?.timezone ?? 'Europe/London',
  language: auth.user?.language ?? 'English',
})
</script>

<style scoped>
.profile-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 18px;
}
.profile-card,
.details {
  padding: 20px;
}
.profile-card {
  align-content: start;
  display: grid;
  gap: 10px;
}
.avatar {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: var(--dach-navy-900);
  color: #fff;
  font-size: 1.25rem;
  font-weight: var(--font-weight-semibold);
}
.details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.upload {
  min-height: 40px;
  border: 1px dashed var(--color-line);
  border-radius: 8px;
  background: var(--color-soft);
  color: var(--color-muted);
}
@media (max-width: 900px) {
  .profile-grid,
  .details {
    grid-template-columns: 1fr;
  }
}
</style>
