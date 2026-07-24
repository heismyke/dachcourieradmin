<template>
  <AppTable
    ><thead>
      <tr>
        <th>Quote</th>
        <th>Customer</th>
        <th>Route</th>
        <th>Service</th>
        <th>Price</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="quote in quotes" :key="quote.id">
        <td>
          <RouterLink :to="`/quotes/${quote.id}`">{{ quote.id }}</RouterLink>
        </td>
        <td>{{ quote.customer }}</td>
        <td>{{ quote.route }}</td>
        <td>{{ quote.service }}</td>
        <td>{{ formatCurrency(quote.price) }}</td>
        <td>
          <AppBadge>{{ quote.status }}</AppBadge>
        </td>
      </tr>
    </tbody></AppTable
  >
</template>
<script setup lang="ts">
import AppBadge from '@/components/common/AppBadge.vue'
import AppTable from '@/components/common/AppTable.vue'
import type { Quote } from '@/types/quote'
import { formatCurrency } from '@/utils/currency'
defineProps<{ quotes: Quote[] }>()
</script>
