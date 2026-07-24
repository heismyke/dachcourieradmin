<template>
  <section class="admin-page">
    <h1>Staff access</h1>
    <AppTable
      ><thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Dach Operator</td>
          <td>Admin</td>
          <td><AppBadge>Active</AppBadge></td>
        </tr>
      </tbody></AppTable
    >
  </section>
</template>
<script setup lang="ts">
import AppBadge from '@/components/common/AppBadge.vue'
import AppTable from '@/components/common/AppTable.vue'
</script>
