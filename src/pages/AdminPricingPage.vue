<template>
  <section class="admin-page">
    <h1>Pricing rules</h1>
    <div class="rules">
      <PricingRuleCard
        title="Distance bands"
        detail="Base mileage, minimum fees, and region multipliers."
      /><PricingRuleCard
        title="Service surcharges"
        detail="Urgency, vehicle type, and out-of-hours pricing."
      /><PricingRuleCard title="Business accounts" detail="Contract rates and volume discounts." />
    </div>
  </section>
</template>
<script setup lang="ts">
import PricingRuleCard from '@/components/pricing/PricingRuleCard.vue'
</script>
<style scoped>
.rules {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
@media (max-width: 900px) {
  .rules {
    grid-template-columns: 1fr;
  }
}
</style>
