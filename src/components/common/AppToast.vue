<template>
  <div v-auto-animate class="toasts">
    <div v-for="item in store.items" :key="item" class="toast">{{ item }}</div>
  </div>
</template>
<script setup lang="ts">
import { useNotificationsStore } from '@/stores/notifications.store'
const store = useNotificationsStore()
</script>
<style scoped>
.toasts {
  position: fixed;
  right: 18px;
  bottom: 18px;
  display: grid;
  gap: 10px;
  z-index: 50;
}
.toast {
  background: var(--color-ink);
  color: #fff;
  border-radius: 6px;
  padding: 10px 12px;
  box-shadow: var(--dach-shadow-md);
  transition:
    opacity var(--dach-motion-normal) var(--dach-motion-ease),
    transform var(--dach-motion-normal) var(--dach-motion-ease);
}
</style>
