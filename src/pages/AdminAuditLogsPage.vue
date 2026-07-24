<template>
  <section class="admin-page">
    <h1>Audit logs</h1>
    <AppTable
      ><thead>
        <tr>
          <th>Actor</th>
          <th>Action</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Dach Operator</td>
          <td>Updated booking status</td>
          <td>10:42</td>
        </tr>
      </tbody></AppTable
    >
  </section>
</template>
<script setup lang="ts">
import AppTable from '@/components/common/AppTable.vue'
</script>
