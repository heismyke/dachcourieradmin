<template>
  <label class="field"
    ><span>{{ label }}</span
    ><textarea class="control" />
  </label>
</template>
<script setup lang="ts">
defineProps<{ label: string }>()
</script>
<style scoped>
.field {
  display: grid;
  gap: 6px;
  font-size: 0.86rem;
  font-weight: var(--font-weight-semibold);
}
textarea {
  min-height: 100px;
}
</style>
