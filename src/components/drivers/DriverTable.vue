<template>
  <AppTable
    ><thead>
      <tr>
        <th>Name</th>
        <th>Area</th>
        <th>Status</th>
        <th>Vehicle</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="driver in drivers" :key="driver.id">
        <td>
          <RouterLink :to="`/drivers/${driver.id}`">{{ driver.name }}</RouterLink>
        </td>
        <td>{{ driver.area }}</td>
        <td>
          <AppBadge>{{ driver.status }}</AppBadge>
        </td>
        <td>{{ driver.vehicle }}</td>
        <td>
          <div class="table-actions">
            <button class="text-action" type="button" @click="$emit('edit', driver)">Edit</button>
            <button class="text-action danger" type="button" @click="$emit('delete', driver)">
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
import type { Driver } from '@/types/driver'
defineProps<{ drivers: Driver[] }>()
defineEmits<{ edit: [driver: Driver]; delete: [driver: Driver] }>()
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
