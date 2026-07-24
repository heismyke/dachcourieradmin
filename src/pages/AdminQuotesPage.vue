<template>
  <section class="admin-page">
    <h1>Quotes</h1>
    <QuoteTable :quotes="store.items" />
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import QuoteTable from '@/components/quotes/QuoteTable.vue'
import { useQuoteStore } from '@/stores/quote.store'
const store = useQuoteStore()
onMounted(store.load)
</script>
