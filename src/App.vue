<template>
  <RouterView v-slot="{ Component, route }">
    <AnimatedPage :route-key="route.fullPath">
      <component :is="Component" />
    </AnimatedPage>
  </RouterView>
</template>

<script setup lang="ts">
import AnimatedPage from '@/components/common/AnimatedPage.vue'
</script>
