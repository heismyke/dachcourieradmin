<template>
  <aside v-if="open" class="drawer">
    <slot />
  </aside>
</template>
<script setup lang="ts">
defineProps<{ open: boolean }>()
</script>
<style scoped>
.drawer {
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: min(440px, 100%);
  background: #fff;
  box-shadow: var(--shadow);
  z-index: 30;
  padding: 22px;
}
</style>
