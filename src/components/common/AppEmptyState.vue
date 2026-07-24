<template>
  <div class="empty"><slot>No operational records found.</slot></div>
</template>
<style scoped>
.empty {
  border: 1px dashed var(--color-line);
  border-radius: var(--radius);
  padding: 28px;
  text-align: center;
  color: var(--color-muted);
}
</style>
