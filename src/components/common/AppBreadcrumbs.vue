<template>
  <nav class="crumbs"><RouterLink to="/">Dashboard</RouterLink><span>/</span><slot /></nav>
</template>
<style scoped>
.crumbs {
  display: flex;
  gap: 8px;
  color: var(--color-muted);
  font-size: 0.88rem;
}
</style>
