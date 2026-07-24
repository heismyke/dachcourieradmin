<template>
  <select class="control" :value="status">
    <option v-for="item in bookingStatuses" :key="item">{{ item }}</option>
  </select>
</template>
<script setup lang="ts">
import { bookingStatuses } from '@/constants/bookingStatuses'
defineProps<{ status: string }>()
</script>
