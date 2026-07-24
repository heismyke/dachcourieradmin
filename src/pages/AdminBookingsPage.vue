<template>
  <section class="admin-page">
    <div class="page-head">
      <div>
        <h1>Bookings</h1>
        <p class="muted">Assign drivers, update statuses, and manage proof of delivery.</p>
      </div>
      <AppButton @click="openCreate">New booking</AppButton>
    </div>
    <BookingTable :bookings="store.items" @edit="openEdit" @delete="openDelete" />

    <AppModal :open="formOpen">
      <form class="crud-form" @submit.prevent="saveBooking">
        <div>
          <h2>{{ editingId ? 'Edit booking' : 'New booking' }}</h2>
          <p class="muted">Manage the booking details shown in operations.</p>
        </div>
        <div class="form-grid">
          <AppInput v-model="form.reference" label="Reference" required />
          <AppInput v-model="form.customer" label="Customer" required />
          <AppInput v-model="form.route" label="Route" required />
          <AppSelect v-model="form.status" label="Status">
            <option v-for="status in bookingStatuses" :key="status" :value="status">
              {{ status }}
            </option>
          </AppSelect>
          <AppInput v-model="form.driver" label="Driver" required />
          <AppInput v-model="form.service" label="Service" required />
          <AppInput v-model="form.value" label="Value" min="0" step="0.01" type="number" required />
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" type="button" @click="closeForm">Cancel</AppButton>
          <AppButton type="submit">{{ editingId ? 'Save changes' : 'Create booking' }}</AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal :open="Boolean(deletingBooking)">
      <div class="crud-form">
        <div>
          <h2>Delete booking</h2>
          <p class="muted">Delete {{ deletingBooking?.reference }} from the booking list?</p>
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" @click="deletingBooking = null">Cancel</AppButton>
          <AppButton @click="deleteBooking">Delete booking</AppButton>
        </div>
      </div>
    </AppModal>
  </section>
</template>
<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'
import AppModal from '@/components/common/AppModal.vue'
import AppSelect from '@/components/common/AppSelect.vue'
import BookingTable from '@/components/bookings/BookingTable.vue'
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

function saveBooking() {
  const payload = { ...form, value: Number(form.value) }
  if (editingId.value) store.update(editingId.value, payload)
  else store.create(payload)
  closeForm()
}

function openDelete(booking: Booking) {
  deletingBooking.value = booking
}

function deleteBooking() {
  if (!deletingBooking.value) return
  store.remove(deletingBooking.value.id)
  deletingBooking.value = null
}
</script>
<style scoped>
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
  .form-grid {
    grid-template-columns: 1fr;
  }
  .modal-actions {
    display: grid;
  }
}
</style>
