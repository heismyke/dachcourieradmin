<template>
  <div class="shell">
    <AdminSidebar />
    <div>
      <AdminTopbar />
      <main class="content"><RouterView /></main>
    </div>
    <MobileNavigation /><AppToast />
  </div>
</template>
<script setup lang="ts">
import AdminSidebar from '@/components/layout/AdminSidebar.vue'
import AdminTopbar from '@/components/layout/AdminTopbar.vue'
import MobileNavigation from '@/components/layout/MobileNavigation.vue'
import AppToast from '@/components/common/AppToast.vue'
</script>
<style scoped>
.shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}
.content {
  padding: 24px;
}
@media (max-width: 900px) {
  .shell {
    grid-template-columns: 1fr;
  }
  .shell :deep(.sidebar) {
    display: none;
  }
  .content {
    padding-bottom: 78px;
  }
}
</style>
