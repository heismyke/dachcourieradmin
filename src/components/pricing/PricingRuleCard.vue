<template>
  <article class="card rule">
    <strong>{{ title }}</strong>
    <p class="muted">{{ detail }}</p>
  </article>
</template>
<script setup lang="ts">
defineProps<{ title: string; detail: string }>()
</script>
<style scoped>
.rule {
  padding: 18px;
  display: grid;
  gap: 8px;
}
</style>
