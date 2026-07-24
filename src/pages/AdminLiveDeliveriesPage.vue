<template>
  <section class="admin-page">
    <h1>Live deliveries</h1>
    <LiveDeliveryTable :items="store.live" />
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import LiveDeliveryTable from '@/components/tracking/LiveDeliveryTable.vue'
import { useTrackingStore } from '@/stores/tracking.store'
const store = useTrackingStore()
onMounted(store.load)
</script>
