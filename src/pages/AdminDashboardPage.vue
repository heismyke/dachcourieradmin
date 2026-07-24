<template>
  <section class="admin-page">
    <section class="dashboard-banner" aria-label="Courier operations overview">
      <img :src="bannerImage" alt="" />
      <div class="banner-shade"></div>
      <div class="banner-copy">
        <span>Live network view</span>
        <strong>Today’s courier operations at a glance.</strong>
      </div>
      <div class="banner-panel">
        <span>Shift summary</span>
        <div class="banner-stats">
          <strong>{{ store.metrics[1]?.value ?? '98.6%' }}</strong>
          <small>on-time</small>
        </div>
        <dl>
          <div>
            <dt>Active</dt>
            <dd>{{ store.metrics[0]?.value ?? '184' }}</dd>
          </div>
          <div>
            <dt>Exceptions</dt>
            <dd>{{ store.metrics[3]?.value ?? '4' }}</dd>
          </div>
        </dl>
      </div>
    </section>
    <div class="page-head">
      <div>
        <h1>Dashboard</h1>
        <p class="muted">Operational snapshot for today’s courier network.</p>
      </div>
    </div>
    <MetricGrid :metrics="store.metrics" />
    <div class="split">
      <BookingTable :bookings="bookings.items" /><ActivityFeed :items="store.activity" />
    </div>
  </section>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import MetricGrid from '@/components/dashboard/MetricGrid.vue'
import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'
import BookingTable from '@/components/bookings/BookingTable.vue'
import { useAdminDashboardStore } from '@/stores/adminDashboard.store'
import { useAdminBookingsStore } from '@/stores/adminBookings.store'
import bannerImage from '@/assets/images/admin-login-depot.png'
const store = useAdminDashboardStore()
const bookings = useAdminBookingsStore()
onMounted(() => {
  store.load()
  bookings.load()
})
</script>
<style scoped>
.dashboard-banner {
  min-height: 260px;
  position: relative;
  display: grid;
  align-items: end;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-ink);
  padding: 28px;
}
.dashboard-banner img,
.banner-shade {
  position: absolute;
  inset: 0;
}
.dashboard-banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 58%;
}
.banner-shade {
  background:
    linear-gradient(90deg, rgb(7 23 44 / 86%), rgb(7 23 44 / 58%) 46%, rgb(7 23 44 / 16%)),
    linear-gradient(0deg, rgb(7 23 44 / 42%), transparent);
}
.banner-copy {
  position: relative;
  z-index: 1;
  max-width: 680px;
  display: grid;
  gap: 7px;
  color: #fff;
}
.banner-copy span,
.banner-panel > span {
  color: rgb(255 255 255 / 78%);
  font-size: 0.86rem;
  font-weight: var(--font-weight-semibold);
}
.banner-copy strong {
  max-width: 18ch;
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 1.45vw, 1.55rem);
  line-height: 1.12;
  font-weight: var(--font-weight-bold);
}
.banner-panel {
  position: absolute;
  right: 18px;
  bottom: 18px;
  z-index: 1;
  display: grid;
  gap: 10px;
  min-width: 190px;
  border: 1px solid rgb(255 255 255 / 24%);
  border-radius: 7px;
  background: rgb(255 255 255 / 13%);
  color: #fff;
  padding: 13px 14px;
}
.banner-stats {
  display: grid;
  gap: 2px;
}
.banner-stats strong {
  font-size: 1.5rem;
  line-height: 1;
}
.banner-stats small {
  color: rgb(255 255 255 / 72%);
  font-weight: var(--font-weight-semibold);
}
.banner-panel dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.banner-panel dt {
  color: rgb(255 255 255 / 68%);
  font-size: 0.78rem;
  font-weight: var(--font-weight-semibold);
}
.banner-panel dd {
  margin: 0;
  font-weight: var(--font-weight-bold);
}
.split {
  display: grid;
  grid-template-columns: 1.4fr 0.7fr;
  gap: 16px;
}
@media (max-width: 700px) {
  .dashboard-banner {
    min-height: 260px;
    padding: 18px;
  }
  .banner-panel {
    position: relative;
    right: auto;
    bottom: auto;
    width: min(100%, 240px);
    margin-top: 18px;
  }
}
@media (max-width: 1100px) {
  .split {
    grid-template-columns: 1fr;
  }
}
</style>
