<template>
  <label class="field"
    ><span>{{ label }}</span
    ><input
      class="control"
      :value="modelValue"
      v-bind="$attrs"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  /></label>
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
