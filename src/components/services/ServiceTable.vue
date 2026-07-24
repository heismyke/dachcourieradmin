<template>
  <AppTable
    ><thead>
      <tr>
        <th>Name</th>
        <th>Base price</th>
        <th>SLA</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="service in services" :key="service.id">
        <td>{{ service.name }}</td>
        <td>{{ formatCurrency(service.basePrice) }}</td>
        <td>{{ service.sla }}</td>
        <td>
          <AppBadge>{{ service.active ? 'Active' : 'Paused' }}</AppBadge>
        </td>
      </tr>
    </tbody></AppTable
  >
</template>
<script setup lang="ts">
import AppBadge from '@/components/common/AppBadge.vue'
import AppTable from '@/components/common/AppTable.vue'
import type { CourierService } from '@/types/service'
import { formatCurrency } from '@/utils/currency'
defineProps<{ services: CourierService[] }>()
</script>
