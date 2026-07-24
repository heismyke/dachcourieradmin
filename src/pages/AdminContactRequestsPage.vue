<template>
  <section class="admin-page">
    <h1>Contact requests</h1>
    <AppTable
      ><thead>
        <tr>
          <th>Name</th>
          <th>Topic</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Jordan Lee</td>
          <td>Business account</td>
          <td><AppBadge>Open</AppBadge></td>
        </tr>
      </tbody></AppTable
    >
  </section>
</template>
<script setup lang="ts">
import AppBadge from '@/components/common/AppBadge.vue'
import AppTable from '@/components/common/AppTable.vue'
</script>
