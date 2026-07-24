<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Account settings</h1>
        <p class="muted">Configure your admin workspace preferences.</p>
      </div>
      <AppButton>Save settings</AppButton>
    </div>
    <form class="card settings-form">
      <AppInput v-model="form.displayName" label="Display name" />
      <AppInput v-model="form.phone" label="Contact phone" />
      <AppSelect v-model="form.timezone" label="Time zone">
        <option>Europe/London</option>
        <option>Africa/Lagos</option>
        <option>UTC</option>
      </AppSelect>
      <AppSelect v-model="form.dateFormat" label="Date format">
        <option>DD/MM/YYYY</option>
        <option>YYYY-MM-DD</option>
      </AppSelect>
      <AppSelect v-model="form.timeFormat" label="Time format">
        <option>24-hour</option>
        <option>12-hour</option>
      </AppSelect>
      <AppSelect v-model="form.language" label="Language">
        <option>English</option>
        <option>French</option>
      </AppSelect>
      <AppSelect v-model="form.landingPage" label="Default dashboard landing page">
        <option>Operations dashboard</option>
        <option>Bookings</option>
        <option>Live deliveries</option>
      </AppSelect>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'
import AppSelect from '@/components/common/AppSelect.vue'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const form = reactive({
  displayName: auth.user?.fullName ?? '',
  phone: auth.user?.phone ?? '',
  timezone: auth.user?.timezone ?? 'Europe/London',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '24-hour',
  language: auth.user?.language ?? 'English',
  landingPage: 'Operations dashboard',
})
</script>

<style scoped>
.settings-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 20px;
}
@media (max-width: 800px) {
  .settings-form {
    grid-template-columns: 1fr;
  }
}
</style>
