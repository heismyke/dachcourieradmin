<template>
  <component
    :is="to ? RouterLink : 'button'"
    :to="to"
    class="button"
    :class="{ secondary: variant === 'secondary' }"
    ><slot
  /></component>
</template>
<script setup lang="ts">
import { RouterLink } from 'vue-router'
withDefaults(defineProps<{ to?: string; variant?: 'primary' | 'secondary' }>(), {
  to: undefined,
  variant: 'primary',
})
</script>
