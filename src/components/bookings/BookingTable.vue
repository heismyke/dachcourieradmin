<template>
  <AppTable
    ><thead>
      <tr>
        <th>Reference</th>
        <th>Customer</th>
        <th>Route</th>
        <th>Status</th>
        <th>Driver</th>
        <th>Value</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="booking in bookings" :key="booking.id">
        <td>
          <RouterLink :to="`/bookings/${booking.id}`">{{ booking.reference }}</RouterLink>
        </td>
        <td>{{ booking.customer }}</td>
        <td>{{ booking.route }}</td>
        <td>
          <AppBadge>{{ booking.status }}</AppBadge>
        </td>
        <td>{{ booking.driver }}</td>
        <td>{{ formatCurrency(booking.value) }}</td>
        <td>
          <div class="table-actions">
            <button class="text-action" type="button" @click="$emit('edit', booking)">Edit</button>
            <button class="text-action danger" type="button" @click="$emit('delete', booking)">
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
import type { Booking } from '@/types/booking'
import { formatCurrency } from '@/utils/currency'
defineProps<{ bookings: Booking[] }>()
defineEmits<{ edit: [booking: Booking]; delete: [booking: Booking] }>()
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
