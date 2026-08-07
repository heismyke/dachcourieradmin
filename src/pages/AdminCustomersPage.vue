<template>
  <section class="admin-page">
    <div class="page-head">
      <h1>Customers</h1>
      <AppButton @click="openCreate">Add customer</AppButton>
    </div>
    <CustomerTable :customers="store.items" @edit="openEdit" @delete="openDelete" />

    <AppModal :open="formOpen">
      <form class="crud-form" @submit.prevent="saveCustomer">
        <div>
          <h2>{{ editingId ? 'Edit customer' : 'Add customer' }}</h2>
          <p class="muted">Manage customer account details and admin reporting totals.</p>
        </div>
        <div class="form-grid">
          <AppInput v-model="form.name" label="Name" required />
          <AppInput v-model="form.company" label="Company" required />
          <AppInput v-model="form.email" label="Email" type="email" required />
          <AppInput
            v-model="form.bookings"
            label="Bookings"
            min="0"
            step="1"
            type="number"
            required
          />
          <AppInput v-model="form.spend" label="Spend" min="0" step="0.01" type="number" required />
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" type="button" @click="closeForm">Cancel</AppButton>
          <AppButton type="submit">{{ editingId ? 'Save changes' : 'Create customer' }}</AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal :open="Boolean(deletingCustomer)">
      <div class="crud-form">
        <div>
          <h2>Delete customer</h2>
          <p class="muted">Delete {{ deletingCustomer?.name }} from the customer list?</p>
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" @click="deletingCustomer = null">Cancel</AppButton>
          <AppButton @click="deleteCustomer">Delete customer</AppButton>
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
import CustomerTable from '@/components/customers/CustomerTable.vue'
import { useAdminCustomersStore } from '@/stores/adminCustomers.store'
import type { Customer } from '@/types/customer'
const store = useAdminCustomersStore()
onMounted(store.load)

const formOpen = ref(false)
const editingId = ref<string | null>(null)
const deletingCustomer = ref<Customer | null>(null)
const form = reactive({ name: '', company: '', email: '', bookings: '', spend: '' })

function resetForm() {
  Object.assign(form, { name: '', company: '', email: '', bookings: '', spend: '' })
}

function openCreate() {
  editingId.value = null
  resetForm()
  formOpen.value = true
}

function openEdit(customer: Customer) {
  editingId.value = customer.id
  Object.assign(form, {
    ...customer,
    bookings: String(customer.bookings),
    spend: String(customer.spend),
  })
  formOpen.value = true
}

function closeForm() {
  formOpen.value = false
}

async function saveCustomer() {
  const payload = { ...form, bookings: Number(form.bookings), spend: Number(form.spend) }
  if (editingId.value) await store.update(editingId.value, payload)
  else await store.create(payload)
  closeForm()
}

function openDelete(customer: Customer) {
  deletingCustomer.value = customer
}

async function deleteCustomer() {
  if (!deletingCustomer.value) return
  await store.remove(deletingCustomer.value.id)
  deletingCustomer.value = null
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
