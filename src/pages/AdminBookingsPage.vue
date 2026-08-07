<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Shipments</h1>
        <p class="muted">Track arrivals, capacity, departures, and delivery exceptions.</p>
      </div>
      <AppButton @click="openCreate">Create shipment</AppButton>
    </div>

    <div class="shipment-toolbar">
      <div class="shipment-tabs" role="tablist" aria-label="Shipment views">
        <button
          v-for="tab in shipmentTabs"
          :key="tab.id"
          type="button"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.label }} <span>{{ tab.count }}</span>
        </button>
      </div>
      <div class="shipment-filters">
        <label>
          Sort by
          <select v-model="sortMode" class="control">
            <option value="delay">Delayed</option>
            <option value="arrival">Arrival time</option>
            <option value="value">Value</option>
          </select>
        </label>
        <label>
          Date
          <select v-model="arrivalDate" class="control">
            <option>24 Jul</option>
            <option>25 Jul</option>
            <option>26 Jul</option>
          </select>
        </label>
      </div>
    </div>

    <div v-if="activeTab === 'available'" class="shipment-cards">
      <article
        v-for="card in availableShipmentCards"
        :key="card.reference"
        class="card shipment-card"
      >
        <div>
          <div class="shipment-card-head">
            <h2>{{ card.route }}</h2>
            <strong :class="card.tone">{{ card.capacity }}</strong>
          </div>
          <dl>
            <div>
              <dt>Available, kg</dt>
              <dd>{{ card.available }} / {{ card.total }}</dd>
            </div>
            <div>
              <dt>Shipment number</dt>
              <dd>{{ card.reference }}</dd>
            </div>
            <div>
              <dt>Truck</dt>
              <dd>{{ card.truck }}</dd>
            </div>
          </dl>
        </div>
        <div class="truck-visual" aria-hidden="true">
          <div class="truck-cab"></div>
          <div class="truck-box"><i :class="card.tone" :style="{ width: card.capacity }"></i></div>
          <span></span>
          <span></span>
        </div>
      </article>
    </div>

    <div v-else class="shipment-table card">
      <table>
        <thead>
          <tr>
            <th>Destination</th>
            <th>Shipment number</th>
            <th>Truck</th>
            <th>Total weight, kg</th>
            <th>Status</th>
            <th>Departure date</th>
            <th>Arrival date</th>
            <th>Time delay</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="booking in sortedShipments" :key="booking.id">
            <td>{{ booking.route }}</td>
            <td>
              <RouterLink :to="`/bookings/${booking.id}`">{{ booking.reference }}</RouterLink>
            </td>
            <td>{{ shipmentMeta(booking).truck }}</td>
            <td>{{ shipmentMeta(booking).weight }}</td>
            <td>
              <AppBadge>{{ shipmentLabel(booking.status) }}</AppBadge>
            </td>
            <td>{{ shipmentMeta(booking).departure }}</td>
            <td>{{ shipmentMeta(booking).arrival }}</td>
            <td>{{ shipmentMeta(booking).delay }}</td>
            <td>
              <div class="table-actions">
                <button class="text-action" type="button" @click="openEdit(booking)">Edit</button>
                <button class="text-action danger" type="button" @click="openDelete(booking)">
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <AppModal :open="formOpen">
      <form class="crud-form" @submit.prevent="saveBooking">
        <div>
          <h2>{{ editingId ? 'Edit shipment' : 'Create shipment' }}</h2>
          <p class="muted">Manage shipment details shown in operations.</p>
        </div>
        <div class="form-grid">
          <AppInput v-model="form.reference" label="Reference" required />
          <AppInput v-model="form.customer" label="Customer ID" required />
          <AppInput v-model="form.route" label="Route: pickup -> dropoff" required />
          <AppSelect v-model="form.status" label="Status">
            <option v-for="status in bookingStatuses" :key="status" :value="status">
              {{ status }}
            </option>
          </AppSelect>
          <AppInput v-model="form.driver" label="Driver" required />
          <AppInput v-model="form.service" label="Service ID" required />
          <AppInput v-model="form.value" label="Value" min="0" step="0.01" type="number" required />
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" type="button" @click="closeForm">Cancel</AppButton>
          <AppButton type="submit">{{ editingId ? 'Save changes' : 'Create shipment' }}</AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal :open="Boolean(deletingBooking)">
      <div class="crud-form">
        <div>
          <h2>Delete shipment</h2>
          <p class="muted">Delete {{ deletingBooking?.reference }} from the shipment list?</p>
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" @click="deletingBooking = null">Cancel</AppButton>
          <AppButton @click="deleteBooking">Delete shipment</AppButton>
        </div>
      </div>
    </AppModal>
  </section>
</template>
<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import AppBadge from '@/components/common/AppBadge.vue'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'
import AppModal from '@/components/common/AppModal.vue'
import AppSelect from '@/components/common/AppSelect.vue'
import { useAdminBookingsStore } from '@/stores/adminBookings.store'
import type { Booking, BookingStatus } from '@/types/booking'
const store = useAdminBookingsStore()
onMounted(store.load)

const bookingStatuses: BookingStatus[] = [
  'confirmed',
  'assigned',
  'collected',
  'in_transit',
  'delivered',
  'exception',
]
const activeTab = ref<'arrival' | 'available' | 'departure'>('arrival')
const sortMode = ref<'delay' | 'arrival' | 'value'>('delay')
const arrivalDate = ref('24 Jul')
const formOpen = ref(false)
const editingId = ref<string | null>(null)
const deletingBooking = ref<Booking | null>(null)
const form = reactive({
  reference: '',
  customer: '',
  route: '',
  status: 'confirmed' as BookingStatus,
  driver: '',
  service: '',
  value: '',
})

const shipmentTabs = computed(() => [
  { id: 'arrival' as const, label: 'Arrival', count: store.items.length },
  {
    id: 'available' as const,
    label: 'Available',
    count: store.items.filter((booking) => booking.status === 'assigned').length,
  },
  {
    id: 'departure' as const,
    label: 'Departure',
    count: store.items.filter((booking) => booking.status !== 'delivered').length,
  },
])
const visibleShipments = computed(() => {
  if (activeTab.value === 'departure') {
    return store.items.filter((booking) => booking.status !== 'delivered')
  }
  return store.items
})
const sortedShipments = computed(() => {
  return [...visibleShipments.value].sort((a, b) => {
    if (sortMode.value === 'value') return b.value - a.value
    if (sortMode.value === 'arrival') {
      return shipmentMeta(a).arrival.localeCompare(shipmentMeta(b).arrival)
    }
    return delayMinutes(shipmentMeta(b).delay) - delayMinutes(shipmentMeta(a).delay)
  })
})
const availableShipmentCards = computed(() => {
  const available = store.items.filter((booking) => booking.status === 'assigned')
  const source = available.length ? available : store.items

  return source.map((booking, index) => {
    const meta = shipmentMeta(booking)
    const capacity = ['90%', '50%', '25%', '20%'][index % 4]
    const total = [200, 400, 300, 200][index % 4]
    const used = Math.round((Number.parseInt(capacity) / 100) * total)

    return {
      route: booking.route,
      reference: booking.reference,
      truck: meta.truck,
      total,
      available: total - used,
      capacity,
      tone:
        Number.parseInt(capacity) >= 75
          ? 'danger'
          : Number.parseInt(capacity) >= 45
            ? 'warning'
            : 'ok',
    }
  })
})

function shipmentMeta(booking: Booking) {
  const index = store.items.findIndex((item) => item.id === booking.id)
  const trucks = ['Iveco 80E18', 'Iveco 90E14', 'Ford Transit', 'Mercedes Sprinter']
  const weights = [800, 200, 400, 250, 600]
  const arrivals = ['24 Jul, 07:05', '24 Jul, 10:05', '24 Jul, 11:40', '24 Jul, 13:10']
  const delays: Record<BookingStatus, string> = {
    confirmed: '-',
    assigned: '-',
    collected: '0:30 h',
    in_transit: '2:05 h',
    delivered: '-',
    exception: '5:05 h',
  }

  return {
    truck: trucks[Math.max(index, 0) % trucks.length],
    weight: weights[Math.max(index, 0) % weights.length],
    departure: '24 Jul, 08:00',
    arrival: arrivals[Math.max(index, 0) % arrivals.length],
    delay: booking.status === 'assigned' ? '-' : delays[booking.status],
  }
}

function delayMinutes(delay: string) {
  if (delay === '-') return 0
  const [hours = '0', minutes = '0'] = delay.replace(' h', '').split(':')
  return Number(hours) * 60 + Number(minutes)
}

function shipmentLabel(status: BookingStatus) {
  const labels: Record<BookingStatus, string> = {
    confirmed: 'Ready',
    assigned: 'Available',
    collected: 'Departed',
    in_transit: 'Delayed',
    delivered: 'Arrived',
    exception: 'Exception',
  }
  return labels[status]
}

function resetForm() {
  Object.assign(form, {
    reference: '',
    customer: '',
    route: '',
    status: 'confirmed',
    driver: '',
    service: '',
    value: '',
  })
}

function openCreate() {
  editingId.value = null
  resetForm()
  formOpen.value = true
}

function openEdit(booking: Booking) {
  editingId.value = booking.id
  Object.assign(form, { ...booking, value: String(booking.value) })
  formOpen.value = true
}

function closeForm() {
  formOpen.value = false
}

async function saveBooking() {
  const payload = { ...form, value: Number(form.value) }
  if (editingId.value) await store.update(editingId.value, payload)
  else await store.create(payload)
  closeForm()
}

function openDelete(booking: Booking) {
  deletingBooking.value = booking
}

async function deleteBooking() {
  if (!deletingBooking.value) return
  await store.remove(deletingBooking.value.id)
  deletingBooking.value = null
}
</script>
<style scoped>
.shipment-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.shipment-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.shipment-tabs button {
  min-height: 42px;
  border: 1px solid var(--color-line);
  border-radius: 7px;
  background: #fff;
  color: var(--color-muted);
  font-weight: var(--font-weight-semibold);
  padding: 0 16px;
}
.shipment-tabs button.active {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: #fff;
}
.shipment-tabs span {
  opacity: 0.78;
}
.shipment-filters {
  display: flex;
  align-items: center;
  gap: 10px;
}
.shipment-filters label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-muted);
  font-size: 0.9rem;
  font-weight: var(--font-weight-semibold);
}
.shipment-table {
  overflow: auto;
}
.shipment-table table {
  width: 100%;
  border-collapse: collapse;
}
.shipment-table th,
.shipment-table td {
  border-bottom: 1px solid var(--color-line);
  padding: 15px 14px;
  text-align: left;
  white-space: nowrap;
}
.shipment-table th {
  color: var(--color-muted);
  font-size: 0.86rem;
  font-weight: var(--font-weight-semibold);
}
.shipment-table td {
  font-weight: var(--font-weight-regular);
}
.table-actions {
  display: flex;
  gap: 12px;
}
.text-action {
  color: var(--color-ink);
  font-weight: var(--font-weight-semibold);
}
.text-action.danger {
  color: #c2410c;
}
.shipment-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.shipment-card {
  min-height: 260px;
  display: grid;
  grid-template-columns: minmax(210px, 0.82fr) minmax(260px, 1fr);
  gap: 20px;
  align-items: end;
  overflow: hidden;
  padding: 26px;
}
.shipment-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.shipment-card h2 {
  font-size: 1.2rem;
  line-height: 1.2;
}
.shipment-card-head strong {
  font-size: 1.9rem;
  line-height: 1;
}
.shipment-card-head strong.danger {
  color: #dc2626;
}
.shipment-card-head strong.warning {
  color: #d97706;
}
.shipment-card-head strong.ok {
  color: #16a34a;
}
.shipment-card dl {
  display: grid;
  gap: 18px;
  margin-top: 28px;
}
.shipment-card dt {
  color: var(--color-muted);
  font-weight: var(--font-weight-semibold);
}
.shipment-card dd {
  margin: 5px 0 0;
  font-size: 1.04rem;
  font-weight: var(--font-weight-semibold);
}
.truck-visual {
  min-height: 152px;
  position: relative;
  align-self: end;
}
.truck-cab {
  position: absolute;
  left: 0;
  bottom: 28px;
  width: 100px;
  height: 82px;
  border: 2px solid var(--color-line);
  border-right: 0;
  border-radius: 22px 6px 4px 12px;
  background: #f8fafc;
}
.truck-cab::before {
  content: '';
  position: absolute;
  right: 16px;
  top: 16px;
  width: 32px;
  height: 24px;
  border-radius: 4px;
  background: #dbe3ed;
}
.truck-box {
  position: absolute;
  right: 0;
  bottom: 36px;
  left: 88px;
  height: 92px;
  overflow: hidden;
  border: 2px solid var(--color-line);
  background: linear-gradient(180deg, #fff, #f8fafc);
}
.truck-box i {
  display: block;
  height: 100%;
  opacity: 0.88;
}
.truck-box i.danger {
  background: #dc2626;
}
.truck-box i.warning {
  background: #f59e0b;
}
.truck-box i.ok {
  background: #22c55e;
}
.truck-visual span {
  position: absolute;
  bottom: 18px;
  width: 36px;
  height: 36px;
  border: 7px solid #cbd5e1;
  border-radius: 999px;
  background: #64748b;
}
.truck-visual span:nth-of-type(1) {
  left: 52px;
}
.truck-visual span:nth-of-type(2) {
  right: 60px;
}
.crud-form {
  display: grid;
  gap: 18px;
}
.form-grid {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
@media (max-width: 640px) {
  .shipment-toolbar,
  .shipment-filters {
    display: grid;
    align-items: stretch;
  }
  .shipment-filters label {
    display: grid;
  }
  .shipment-cards {
    grid-template-columns: 1fr;
  }
  .shipment-card {
    grid-template-columns: 1fr;
  }
  .truck-visual {
    min-height: 140px;
  }
  .form-grid {
    grid-template-columns: 1fr;
  }
  .modal-actions {
    display: grid;
  }
}
@media (max-width: 1120px) {
  .shipment-toolbar {
    display: grid;
  }
  .shipment-cards {
    grid-template-columns: 1fr;
  }
}
</style>
