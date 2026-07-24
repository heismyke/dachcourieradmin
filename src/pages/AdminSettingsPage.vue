<template>
  <section class="admin-page">
    <h1>Company settings</h1>
    <SettingsPanel title="Company profile"
      ><AppInput label="Trading name" model-value="Dach Courier Services" /><AppTextarea
        label="Support notice" /></SettingsPanel
    ><SettingsPanel title="Operational defaults"
      ><AppSelect label="Default service"
        ><option>Same Day Courier</option>
        <option>Next Day Delivery</option></AppSelect
      ></SettingsPanel
    >
  </section>
</template>
<script setup lang="ts">
import AppInput from '@/components/common/AppInput.vue'
import AppSelect from '@/components/common/AppSelect.vue'
import AppTextarea from '@/components/common/AppTextarea.vue'
import SettingsPanel from '@/components/settings/SettingsPanel.vue'
</script>
