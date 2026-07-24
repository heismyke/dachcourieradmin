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
    <div class="overview-grid" aria-label="Operations overview">
      <section class="card overview-card delayed-card">
        <div class="card-head">
          <h2>Delayed deliveries</h2>
          <button type="button">Show all</button>
        </div>
        <div class="delay-table">
          <div class="delay-row delay-heading">
            <span>Route</span>
            <span>Driver</span>
            <span>ETA</span>
            <span>Delay</span>
          </div>
          <div v-for="delay in delayedDeliveries" :key="delay.route" class="delay-row">
            <span>{{ delay.route }}</span>
            <span>{{ delay.driver }}</span>
            <span>{{ delay.eta }}</span>
            <strong>{{ delay.delay }}</strong>
          </div>
        </div>
      </section>

      <section class="card overview-card plan-card">
        <div>
          <h2>Daily plan</h2>
          <p class="muted">Fri 24 Jul</p>
        </div>
        <div class="plan-content">
          <dl>
            <div v-for="item in dailyPlan" :key="item.label">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
          <div class="plan-panel">
            <span>Route capacity</span>
            <strong>78%</strong>
            <small>42 routes scheduled</small>
          </div>
        </div>
      </section>

      <section class="card overview-card">
        <div class="card-head">
          <h2>Available drivers</h2>
          <button type="button">Show all</button>
        </div>
        <div class="driver-list">
          <div v-for="driver in availableDrivers" :key="driver.name" class="driver-row">
            <div>
              <strong>{{ driver.name }}</strong>
              <span>{{ driver.route }}</span>
            </div>
            <div class="capacity">
              <span>{{ driver.capacity }}</span>
              <div><i :style="{ width: driver.capacity }"></i></div>
            </div>
          </div>
        </div>
      </section>

      <section class="card overview-card">
        <div class="card-head">
          <h2>Recent requests</h2>
          <button type="button">Show all</button>
        </div>
        <div class="request-list">
          <div v-for="request in recentRequests" :key="request.title" class="request-row">
            <div class="request-icon">{{ request.initials }}</div>
            <div>
              <strong>{{ request.title }}</strong>
              <span>{{ request.detail }}</span>
            </div>
            <time>{{ request.time }}</time>
          </div>
        </div>
      </section>
    </div>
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
const delayedDeliveries = [
  { route: 'Manchester to London', driver: 'Grace N.', eta: '11:40', delay: '35m' },
  { route: 'Leeds to Bristol', driver: 'Owen R.', eta: '12:15', delay: '22m' },
  { route: 'Birmingham to Cardiff', driver: 'Imani C.', eta: '13:05', delay: '18m' },
]
const dailyPlan = [
  { label: 'Shipments processed', value: '1,010 / 2,020' },
  { label: 'Orders processed', value: '650 / 1,300' },
  { label: 'Requests reviewed', value: '10 / 20' },
]
const availableDrivers = [
  { name: 'Owen Reed', route: 'South West corridor', capacity: '90%' },
  { name: 'Imani Clarke', route: 'Midlands coverage', capacity: '62%' },
  { name: 'Hannah Brooks', route: 'North East standby', capacity: '35%' },
]
const recentRequests = [
  { initials: 'PR', title: 'Proof review', detail: 'DACH-62RW1A delivery photo', time: '4m ago' },
  {
    initials: 'RA',
    title: 'Route adjustment',
    detail: 'London drop-off window changed',
    time: '12m ago',
  },
  {
    initials: 'SC',
    title: 'Service change',
    detail: 'Upgrade request for same-day courier',
    time: '21m ago',
  },
]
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
.overview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.overview-card {
  min-height: 250px;
  display: grid;
  align-content: start;
  gap: 18px;
  padding: 20px;
}
.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.card-head h2,
.plan-card h2 {
  font-size: 1.12rem;
}
.card-head button {
  color: var(--color-muted);
  font-weight: var(--font-weight-semibold);
}
.delay-table,
.driver-list,
.request-list {
  display: grid;
}
.delay-row {
  display: grid;
  grid-template-columns: 1.5fr 0.9fr 0.7fr 0.6fr;
  gap: 14px;
  align-items: center;
  border-bottom: 1px solid var(--color-line);
  padding: 13px 0;
}
.delay-row:last-child,
.driver-row:last-child,
.request-row:last-child {
  border-bottom: 0;
}
.delay-heading {
  border-radius: 7px;
  border-bottom: 0;
  background: var(--color-soft);
  color: var(--color-muted);
  font-size: 0.86rem;
  font-weight: var(--font-weight-semibold);
  padding: 11px 12px;
}
.delay-row strong {
  color: #b45309;
}
.plan-card {
  align-content: stretch;
}
.plan-content {
  display: grid;
  grid-template-columns: 1fr minmax(180px, 0.8fr);
  gap: 20px;
  align-items: stretch;
}
.plan-content dl {
  display: grid;
  gap: 20px;
}
.plan-content dt {
  color: var(--color-muted);
  font-weight: var(--font-weight-semibold);
}
.plan-content dd {
  margin: 5px 0 0;
  font-size: 1.18rem;
  font-weight: var(--font-weight-semibold);
}
.plan-panel {
  display: grid;
  place-content: center;
  gap: 7px;
  border-radius: 7px;
  background: var(--color-soft);
  padding: 22px;
  text-align: center;
}
.plan-panel span,
.plan-panel small {
  color: var(--color-muted);
  font-weight: var(--font-weight-semibold);
}
.plan-panel strong {
  font-size: 2.1rem;
  line-height: 1;
}
.driver-row,
.request-row {
  display: grid;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid var(--color-line);
  padding: 14px 0;
}
.driver-row {
  grid-template-columns: 1fr minmax(140px, 0.45fr);
}
.driver-row strong,
.request-row strong {
  display: block;
  font-weight: var(--font-weight-semibold);
}
.driver-row span,
.request-row span,
.request-row time {
  color: var(--color-muted);
}
.capacity {
  display: grid;
  gap: 7px;
  justify-items: end;
}
.capacity div {
  width: 100%;
  height: 5px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-line);
}
.capacity i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--color-ink);
}
.request-row {
  grid-template-columns: 42px 1fr auto;
}
.request-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--color-soft);
  color: var(--color-muted);
  font-size: 0.82rem;
  font-weight: var(--font-weight-bold);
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
  .overview-grid {
    grid-template-columns: 1fr;
  }
  .split {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 760px) {
  .delay-row,
  .delay-heading {
    grid-template-columns: 1fr;
  }
  .plan-content,
  .driver-row,
  .request-row {
    grid-template-columns: 1fr;
  }
  .capacity {
    justify-items: stretch;
  }
  .request-row time {
    justify-self: start;
  }
}
</style>
