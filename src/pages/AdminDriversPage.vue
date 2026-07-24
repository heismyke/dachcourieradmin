<template>
  <section class="admin-page">
    <div class="page-head">
      <h1>Drivers</h1>
      <AppButton>Add driver</AppButton>
    </div>
    <DriverTable :drivers="store.items" />
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import DriverTable from '@/components/drivers/DriverTable.vue'
import { useAdminDriversStore } from '@/stores/adminDrivers.store'
const store = useAdminDriversStore()
onMounted(store.load)
</script>
