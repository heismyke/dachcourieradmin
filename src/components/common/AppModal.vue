<template>
  <Teleport to="body">
    <div v-if="open" class="backdrop">
      <section class="modal">
        <slot />
      </section>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
defineProps<{ open: boolean }>()
</script>
<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  background: rgb(17 24 22 / 44%);
  display: grid;
  place-items: center;
  z-index: 40;
}
.modal {
  width: min(560px, calc(100% - 32px));
  background: #fff;
  border-radius: var(--radius);
  padding: 22px;
  box-shadow: var(--shadow);
}
</style>
