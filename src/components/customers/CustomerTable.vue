<template>
  <AppTable
    ><thead>
      <tr>
        <th>Name</th>
        <th>Company</th>
        <th>Email</th>
        <th>Bookings</th>
        <th>Spend</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="customer in customers" :key="customer.id">
        <td>
          <RouterLink :to="`/customers/${customer.id}`">{{ customer.name }}</RouterLink>
        </td>
        <td>{{ customer.company }}</td>
        <td>{{ customer.email }}</td>
        <td>{{ customer.bookings }}</td>
        <td>{{ formatCurrency(customer.spend) }}</td>
        <td>
          <div class="table-actions">
            <button class="text-action" type="button" @click="$emit('edit', customer)">Edit</button>
            <button class="text-action danger" type="button" @click="$emit('delete', customer)">
              Delete
            </button>
          </div>
        </td>
      </tr>
    </tbody></AppTable
  >
</template>
<script setup lang="ts">
import AppTable from '@/components/common/AppTable.vue'
import type { Customer } from '@/types/customer'
import { formatCurrency } from '@/utils/currency'
defineProps<{ customers: Customer[] }>()
defineEmits<{ edit: [customer: Customer]; delete: [customer: Customer] }>()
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
