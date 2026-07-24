<template>
  <section class="card feed">
    <h3>Recent activity</h3>
    <article v-for="item in items" :key="item.id">
      <strong>{{ item.title }}</strong>
      <p>{{ item.detail }}</p>
      <small>{{ item.time }}</small>
    </article>
  </section>
</template>
<script setup lang="ts">
import type { ActivityItem } from '@/types/dashboard'
defineProps<{ items: ActivityItem[] }>()
</script>
<style scoped>
.feed {
  padding: 18px;
  display: grid;
  gap: 14px;
}
.feed article {
  border-top: 1px solid var(--color-line);
  padding-top: 12px;
}
.feed p {
  color: var(--color-muted);
}
</style>
