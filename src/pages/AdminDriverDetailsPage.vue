<template>
  <section class="admin-page">
    <AppBreadcrumbs><RouterLink to="/drivers">Drivers</RouterLink></AppBreadcrumbs>
    <h1>Driver details</h1>
    <div class="card detail">
      <p class="muted">Availability, assigned deliveries, vehicle details, and documents.</p>
    </div>
  </section>
</template>
<script setup lang="ts">
import AppBreadcrumbs from '@/components/common/AppBreadcrumbs.vue'
</script>
<style scoped>
.detail {
  padding: 18px;
}
</style>
