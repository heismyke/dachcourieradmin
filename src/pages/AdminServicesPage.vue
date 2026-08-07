<template>
  <section class="admin-page">
    <div class="page-head">
      <h1>Courier services</h1>
      <AppButton @click="openCreate">Add service</AppButton>
    </div>
    <ServiceTable :services="store.items" @edit="openEdit" @delete="openDelete" />

    <AppModal :open="formOpen">
      <form class="crud-form" @submit.prevent="saveService">
        <div>
          <h2>{{ editingId ? 'Edit service' : 'Add service' }}</h2>
          <p class="muted">Manage courier products, prices, SLA labels, and availability.</p>
        </div>
        <div class="form-grid">
          <AppInput v-model="form.name" label="Name" required />
          <AppInput
            v-model="form.basePrice"
            label="Base price"
            min="0"
            step="0.01"
            type="number"
            required
          />
          <AppInput v-model="form.sla" label="SLA" required />
          <AppSelect v-model="form.active" label="Status">
            <option value="true">Active</option>
            <option value="false">Paused</option>
          </AppSelect>
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" type="button" @click="closeForm">Cancel</AppButton>
          <AppButton type="submit">{{ editingId ? 'Save changes' : 'Create service' }}</AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal :open="Boolean(deletingService)">
      <div class="crud-form">
        <div>
          <h2>Delete service</h2>
          <p class="muted">Delete {{ deletingService?.name }} from the service list?</p>
        </div>
        <div class="modal-actions">
          <AppButton variant="secondary" @click="deletingService = null">Cancel</AppButton>
          <AppButton @click="deleteService">Delete service</AppButton>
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
import ServiceTable from '@/components/services/ServiceTable.vue'
import { useServicesStore } from '@/stores/services.store'
import type { CourierService } from '@/types/service'
const store = useServicesStore()
onMounted(store.load)

const formOpen = ref(false)
const editingId = ref<string | null>(null)
const deletingService = ref<CourierService | null>(null)
const form = reactive({ name: '', basePrice: '', sla: '', active: 'true' })

function resetForm() {
  Object.assign(form, { name: '', basePrice: '', sla: '', active: 'true' })
}

function openCreate() {
  editingId.value = null
  resetForm()
  formOpen.value = true
}

function openEdit(service: CourierService) {
  editingId.value = service.id
  Object.assign(form, {
    name: service.name,
    basePrice: String(service.basePrice),
    sla: service.sla,
    active: String(service.active),
  })
  formOpen.value = true
}

function closeForm() {
  formOpen.value = false
}

async function saveService() {
  const payload = {
    name: form.name,
    basePrice: Number(form.basePrice),
    sla: form.sla,
    active: form.active === 'true',
  }
  if (editingId.value) await store.update(editingId.value, payload)
  else await store.create(payload)
  closeForm()
}

function openDelete(service: CourierService) {
  deletingService.value = service
}

async function deleteService() {
  if (!deletingService.value) return
  await store.remove(deletingService.value.id)
  deletingService.value = null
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
