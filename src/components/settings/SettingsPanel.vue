<template>
  <section class="card settings">
    <h3>{{ title }}</h3>
    <slot />
  </section>
</template>
<script setup lang="ts">
defineProps<{ title: string }>()
</script>
<style scoped>
.settings {
  padding: 18px;
  display: grid;
  gap: 14px;
}
</style>
