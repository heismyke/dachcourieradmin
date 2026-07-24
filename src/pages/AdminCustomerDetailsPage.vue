<template>
  <section class="admin-page">
    <AppBreadcrumbs><RouterLink to="/customers">Customers</RouterLink></AppBreadcrumbs>
    <h1>Customer details</h1>
    <div class="card detail">
      <p class="muted">Profile, booking history, billing notes, and support activity.</p>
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
