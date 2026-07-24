<template>
  <div class="metrics">
    <article v-for="metric in metrics" :key="metric.label" class="card metric">
      <span class="muted">{{ metric.label }}</span
      ><strong>{{ metric.value }}</strong
      ><small>{{ metric.delta }}</small>
    </article>
  </div>
</template>
<script setup lang="ts">
import type { DashboardMetric } from '@/types/dashboard'
defineProps<{ metrics: DashboardMetric[] }>()
</script>
<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}
@media (max-width: 1000px) {
  .metrics {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 620px) {
  .metrics {
    grid-template-columns: 1fr;
  }
}
</style>
