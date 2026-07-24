<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Bookings</h1>
        <p class="muted">Assign drivers, update statuses, and manage proof of delivery.</p>
      </div>
      <AppButton>New booking</AppButton>
    </div>
    <BookingTable :bookings="store.items" />
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import BookingTable from '@/components/bookings/BookingTable.vue'
import { useAdminBookingsStore } from '@/stores/adminBookings.store'
const store = useAdminBookingsStore()
onMounted(store.load)
</script>
