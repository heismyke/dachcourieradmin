<template>
  <nav class="mobile">
    <RouterLink to="/">Dashboard</RouterLink><RouterLink to="/bookings">Bookings</RouterLink
    ><RouterLink to="/settings">Settings</RouterLink>
  </nav>
</template>
<style scoped>
.mobile {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  border-top: 1px solid var(--color-line);
  grid-template-columns: repeat(3, 1fr);
  z-index: 20;
}
.mobile a {
  text-align: center;
  padding: 12px;
  font-weight: var(--font-weight-medium);
}
@media (max-width: 900px) {
  .mobile {
    display: grid;
  }
}
</style>
