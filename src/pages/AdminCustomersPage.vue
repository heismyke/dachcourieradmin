<template>
  <section class="admin-page">
    <h1>Customers</h1>
    <CustomerTable :customers="store.items" />
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import CustomerTable from '@/components/customers/CustomerTable.vue'
import { useAdminCustomersStore } from '@/stores/adminCustomers.store'
const store = useAdminCustomersStore()
onMounted(store.load)
</script>
