<template>
  <AppTable
    ><thead>
      <tr>
        <th>Name</th>
        <th>Company</th>
        <th>Email</th>
        <th>Bookings</th>
        <th>Spend</th>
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
      </tr>
    </tbody></AppTable
  >
</template>
<script setup lang="ts">
import AppTable from '@/components/common/AppTable.vue'
import type { Customer } from '@/types/customer'
import { formatCurrency } from '@/utils/currency'
defineProps<{ customers: Customer[] }>()
</script>
