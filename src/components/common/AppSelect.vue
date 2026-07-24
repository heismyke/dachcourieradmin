<template>
  <label class="field"
    ><span>{{ label }}</span
    ><select
      class="control"
      :value="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <slot /></select
  ></label>
</template>
<script setup lang="ts">
defineProps<{ label: string; modelValue?: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
<style scoped>
.field {
  display: grid;
  gap: 6px;
  font-size: 0.86rem;
  font-weight: var(--font-weight-semibold);
}
</style>
