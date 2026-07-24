<template>
  <AppTable
    ><thead>
      <tr>
        <th>Name</th>
        <th>Base price</th>
        <th>SLA</th>
        <th>Status</th>
        <th>Actions</th>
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
        <td>
          <div class="table-actions">
            <button class="text-action" type="button" @click="$emit('edit', service)">Edit</button>
            <button class="text-action danger" type="button" @click="$emit('delete', service)">
              Delete
            </button>
          </div>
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
defineEmits<{ edit: [service: CourierService]; delete: [service: CourierService] }>()
</script>
<style scoped>
.table-actions {
  display: flex;
  gap: 12px;
}
.text-action {
  color: var(--color-ink);
  font-weight: var(--font-weight-semibold);
}
.text-action.danger {
  color: #c2410c;
}
</style>
