<template>
  <section class="admin-page">
    <AppBreadcrumbs><RouterLink to="/quotes">Quotes</RouterLink></AppBreadcrumbs>
    <h1>Quote details</h1>
    <div class="card detail">
      <p class="muted">Pricing calculation, quote expiry, and conversion actions.</p>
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
