<template>
  <AppTable
    ><thead>
      <tr>
        <th>Reference</th>
        <th>Driver</th>
        <th>Location</th>
        <th>ETA</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items" :key="item.reference">
        <td>{{ item.reference }}</td>
        <td>{{ item.driver }}</td>
        <td>{{ item.location }}</td>
        <td>{{ item.eta }}</td>
        <td>
          <AppBadge>{{ item.status }}</AppBadge>
        </td>
      </tr>
    </tbody></AppTable
  >
</template>
<script setup lang="ts">
import AppBadge from '@/components/common/AppBadge.vue'
import AppTable from '@/components/common/AppTable.vue'
defineProps<{
  items: { reference: string; driver: string; location: string; eta: string; status: string }[]
}>()
</script>
