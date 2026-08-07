<template>
  <div class="staff-login">
    <header class="login-header">
      <RouterLink to="/" class="brand" aria-label="Dach Courier Admin dashboard">
        <span>Dach Courier Admin</span>
      </RouterLink>
      <nav aria-label="Staff login support">
        <RouterLink to="/login">Help</RouterLink>
        <RouterLink to="/login">Support</RouterLink>
      </nav>
    </header>

    <main class="login-hero" :style="{ backgroundImage: `url(${loginBackdrop})` }">
      <div class="hero-overlay" />
      <form class="login-card" aria-labelledby="staff-login-title" @submit.prevent="submit">
        <div class="card-head">
          <h1 id="staff-login-title">Staff sign in</h1>
        </div>

        <AppInput v-model="email" label="Email" type="email" autocomplete="username" required />

        <div class="password-field">
          <label for="admin-password">Password</label>
          <div class="password-control">
            <input
              id="admin-password"
              v-model="password"
              class="control"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              required
            />
            <button
              type="button"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              @click="showPassword = !showPassword"
            >
              <EyeOff v-if="showPassword" :size="18" />
              <Eye v-else :size="18" />
            </button>
          </div>
        </div>

        <RouterLink class="forgot-link" to="/login">Forgot password?</RouterLink>
        <AppButton class="submit-button">Sign in</AppButton>
      </form>
    </main>

    <footer class="login-footer">
      <RouterLink to="/" class="footer-brand">Dach Courier</RouterLink>
      <nav aria-label="Admin legal and support links">
        <RouterLink to="/login">Privacy</RouterLink>
        <RouterLink to="/login">Terms</RouterLink>
        <RouterLink to="/login">Support</RouterLink>
      </nav>
      <span>2026 © Dach Courier Services</span>
    </footer>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Eye, EyeOff } from 'lucide-vue-next'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'
import { useAuthStore } from '@/stores/auth.store'
import loginBackdrop from '@/assets/images/admin-login-depot.png'

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const auth = useAuthStore()
const router = useRouter()

if (import.meta.env.DEV) {
  email.value = import.meta.env.VITE_DEV_LOGIN_EMAIL ?? 'admin@dachcourier.co.uk'
  password.value = import.meta.env.VITE_DEV_LOGIN_PASSWORD ?? 'ChangeMe123!'
}

const submit = async () => {
  await auth.login(email.value, password.value)
  router.push('/')
}
</script>
<style scoped>
.staff-login {
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
  background: var(--dach-navy-950);
  color: var(--dach-text-primary);
}
.login-header,
.login-footer {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-inline: clamp(22px, 4vw, 52px);
}
.login-header {
  min-height: 68px;
  background: rgb(255 255 255 / 94%);
  border-bottom: 1px solid rgb(214 222 232 / 80%);
  backdrop-filter: blur(16px);
}
.brand,
.login-header nav,
.login-footer nav,
.footer-brand {
  display: flex;
  align-items: center;
}
.brand,
.footer-brand {
  gap: 10px;
  font-weight: var(--font-weight-semibold);
}
.login-header nav {
  gap: 22px;
  color: var(--dach-text-secondary);
  font-size: 0.94rem;
}
.login-hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 620px;
  padding: 64px 20px;
  background-position: center;
  background-size: cover;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgb(7 23 44 / 16%), rgb(7 23 44 / 44%)),
    radial-gradient(circle at center, rgb(7 23 44 / 4%), rgb(7 23 44 / 42%));
}
.login-card {
  position: relative;
  z-index: 1;
  width: min(390px, 100%);
  background: rgb(255 255 255 / 96%);
  border: 1px solid rgb(255 255 255 / 72%);
  border-radius: var(--dach-radius-md);
  box-shadow: var(--dach-shadow-lg);
  padding: 30px;
  display: grid;
  gap: 18px;
  backdrop-filter: blur(14px);
}
.card-head {
  display: grid;
  gap: 6px;
}
.card-head h1 {
  font-size: 1.7rem;
  line-height: 1.12;
}
.password-field {
  display: grid;
  gap: 6px;
  color: var(--dach-grey-700);
  font-size: 0.86rem;
  font-weight: var(--font-weight-medium);
}
.password-control {
  position: relative;
}
.password-control .control {
  width: 100%;
  padding-right: 46px;
}
.password-control button {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: var(--dach-radius-sm);
  background: transparent;
  color: var(--dach-grey-500);
  cursor: pointer;
}
.password-control button:hover {
  background: var(--dach-grey-100);
  color: var(--dach-navy-900);
}
.forgot-link {
  justify-self: center;
  color: var(--dach-blue-700);
  font-size: 0.92rem;
  font-weight: var(--font-weight-medium);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.submit-button {
  width: 100%;
  min-height: 48px;
}
.login-footer {
  min-height: 104px;
  background: rgb(255 255 255 / 96%);
  border-top: 1px solid var(--dach-border-light);
  color: var(--dach-text-muted);
  font-size: 0.9rem;
}
.login-footer nav {
  gap: 22px;
}
@media (max-width: 760px) {
  .login-header,
  .login-footer {
    display: grid;
    justify-content: stretch;
    padding-block: 18px;
  }
  .login-header nav,
  .login-footer nav {
    flex-wrap: wrap;
  }
  .login-hero {
    min-height: 560px;
    padding-block: 42px;
  }
}
</style>
