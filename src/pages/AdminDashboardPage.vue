<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Dashboard</h1>
        <p class="muted">Operational snapshot for today’s courier network.</p>
      </div>
    </div>
    <MetricGrid :metrics="store.metrics" />
    <div class="split">
      <BookingTable :bookings="bookings.items" /><ActivityFeed :items="store.activity" />
    </div>
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import MetricGrid from '@/components/dashboard/MetricGrid.vue'
import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'
import BookingTable from '@/components/bookings/BookingTable.vue'
import { useAdminDashboardStore } from '@/stores/adminDashboard.store'
import { useAdminBookingsStore } from '@/stores/adminBookings.store'
const store = useAdminDashboardStore()
const bookings = useAdminBookingsStore()
onMounted(() => {
  store.load()
  bookings.load()
})
</script>
<style scoped>
.split {
  display: grid;
  grid-template-columns: 1.4fr 0.7fr;
  gap: 16px;
}
@media (max-width: 1100px) {
  .split {
    grid-template-columns: 1fr;
  }
}
</style>
