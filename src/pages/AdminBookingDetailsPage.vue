<template>
  <section class="admin-page">
    <AppBreadcrumbs><RouterLink to="/bookings">Bookings</RouterLink></AppBreadcrumbs>
    <h1>Booking details</h1>
    <div class="card detail">
      <h3>Driver assignment</h3>
      <BookingStatusSelect status="assigned" />
      <p class="muted">
        Proof of delivery upload and status history hooks are ready for the backend API.
      </p>
    </div>
  </section>
</template>
<script setup lang="ts">
import AppBreadcrumbs from '@/components/common/AppBreadcrumbs.vue'
import BookingStatusSelect from '@/components/bookings/BookingStatusSelect.vue'
</script>
<style scoped>
.detail {
  padding: 18px;
  display: grid;
  gap: 14px;
}
</style>
