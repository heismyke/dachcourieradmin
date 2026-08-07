<template>
  <section class="admin-page">
    <div class="page-head">
      <h1>Drivers</h1>
      <AppButton @click="openCreate">Add driver</AppButton>
    </div>
    <DriverTable :drivers="store.items" @edit="openEdit" @delete="openDelete" />

    <AppModal :open="formOpen">
      <form class="crud-form" @submit.prevent="saveDriver">
        <div>
          <h2>{{ editingId ? 'Edit driver' : 'Add driver' }}</h2>
          <p class="muted">Manage driver availability, area, and vehicle assignment.</p>
        </div>
        <div class="form-grid">
          <AppInput v-model="form.name" label="Name" required />
          <AppInput v-model="form.area" label="Area" required />
          <AppInput v-model="form.licenseNumber" label="License number" required />
          <AppSelect v-model="form.status" label="Status">
            <option value="available">available</option>
            <option value="assigned">assigned</option>
            <option value="offline">offline</option>
          </AppSelect>
          <AppInput v-model="form.vehicle" label="Vehicle" required />
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" type="button" @click="closeForm">Cancel</AppButton>
          <AppButton type="submit">{{ editingId ? 'Save changes' : 'Create driver' }}</AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal :open="Boolean(deletingDriver)">
      <div class="crud-form">
        <div>
          <h2>Delete driver</h2>
          <p class="muted">Delete {{ deletingDriver?.name }} from the driver list?</p>
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" @click="deletingDriver = null">Cancel</AppButton>
          <AppButton @click="deleteDriver">Delete driver</AppButton>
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
import DriverTable from '@/components/drivers/DriverTable.vue'
import { useAdminDriversStore } from '@/stores/adminDrivers.store'
import type { Driver } from '@/types/driver'
const store = useAdminDriversStore()
onMounted(store.load)

const formOpen = ref(false)
const editingId = ref<string | null>(null)
const deletingDriver = ref<Driver | null>(null)
const form = reactive({
  name: '',
  area: '',
  status: 'available' as Driver['status'],
  vehicle: '',
  licenseNumber: '',
})

function resetForm() {
  Object.assign(form, { name: '', area: '', status: 'available', vehicle: '', licenseNumber: '' })
}

function openCreate() {
  editingId.value = null
  resetForm()
  formOpen.value = true
}

function openEdit(driver: Driver) {
  editingId.value = driver.id
  Object.assign(form, driver)
  formOpen.value = true
}

function closeForm() {
  formOpen.value = false
}

async function saveDriver() {
  if (editingId.value) await store.update(editingId.value, { ...form })
  else await store.create({ ...form })
  closeForm()
}

function openDelete(driver: Driver) {
  deletingDriver.value = driver
}

async function deleteDriver() {
  if (!deletingDriver.value) return
  await store.remove(deletingDriver.value.id)
  deletingDriver.value = null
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
