<template>
  <section class="admin-page">
    <div class="page-head">
      <h1>Courier services</h1>
      <AppButton>Add service</AppButton>
    </div>
    <ServiceTable :services="store.items" />
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import ServiceTable from '@/components/services/ServiceTable.vue'
import { useServicesStore } from '@/stores/services.store'
const store = useServicesStore()
onMounted(store.load)
</script>
