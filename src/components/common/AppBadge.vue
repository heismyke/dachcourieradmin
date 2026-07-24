<template>
  <span class="badge"><slot /></span>
</template>
<style scoped>
.badge {
  display: inline-flex;
  border: 1px solid var(--color-line);
  background: var(--color-soft);
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 0.78rem;
  font-weight: var(--font-weight-semibold);
}
</style>
