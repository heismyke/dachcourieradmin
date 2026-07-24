<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Notification preferences</h1>
        <p class="muted">Choose which operational alerts you receive.</p>
      </div>
      <AppButton>Save preferences</AppButton>
    </div>

    <form class="card preferences">
      <label v-for="item in alertOptions" :key="item.key" class="toggle">
        <span>
          <strong>{{ item.label }}</strong>
          <small>{{ item.description }}</small>
        </span>
        <input v-model="enabled[item.key]" type="checkbox" />
      </label>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import AppButton from '@/components/common/AppButton.vue'

const alertOptions = [
  {
    key: 'newBookings',
    label: 'New booking alerts',
    description: 'Notify me when bookings arrive.',
  },
  {
    key: 'delays',
    label: 'Delivery delay alerts',
    description: 'Notify me when active deliveries slow down.',
  },
  {
    key: 'failed',
    label: 'Failed delivery alerts',
    description: 'Notify me when a driver marks a failed delivery.',
  },
  {
    key: 'drivers',
    label: 'Driver availability alerts',
    description: 'Notify me when driver capacity changes.',
  },
  {
    key: 'quotes',
    label: 'Quote alerts',
    description: 'Notify me when customer inquiries need review.',
  },
  {
    key: 'support',
    label: 'Customer support alerts',
    description: 'Notify me when support requests are opened.',
  },
  { key: 'email', label: 'Email notifications', description: 'Send selected alerts by email.' },
  {
    key: 'inApp',
    label: 'In-app notifications',
    description: 'Show selected alerts in the admin dashboard.',
  },
]

const enabled = reactive<Record<string, boolean>>({
  newBookings: true,
  delays: true,
  failed: true,
  drivers: false,
  quotes: true,
  support: true,
  email: true,
  inApp: true,
})
</script>

<style scoped>
.preferences {
  display: grid;
  padding: 8px;
}
.toggle {
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  border-bottom: 1px solid var(--color-line);
  padding: 12px;
}
.toggle:last-child {
  border-bottom: 0;
}
.toggle span {
  display: grid;
  gap: 4px;
}
.toggle strong {
  font-weight: var(--font-weight-semibold);
}
.toggle small {
  color: var(--color-muted);
}
.toggle input {
  width: 18px;
  height: 18px;
  accent-color: var(--dach-blue-600);
}
</style>
