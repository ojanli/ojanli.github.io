<script setup>
import { computed, ref } from 'vue'
import LanguageToggle from '@/components/LanguageToggle.vue'
import { direction, language, t } from '../services/locale.js'
import { isAuthConfigured, loginWithUsername, registerWithUsername } from '../services/auth.js'

const emit = defineEmits(['authenticated'])
const mode = ref('register')
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const busy = ref(false)
const errorMessage = ref('')

const isRegistering = computed(() => mode.value === 'register')

const submit = async () => {
  errorMessage.value = ''
  const cleanUsername = username.value.trim().toLowerCase()

  if (!/^[a-z0-9_]{3,24}$/.test(cleanUsername)) {
    errorMessage.value = t('access.error.username')
    return
  }
  if (password.value.length < 8) {
    errorMessage.value = t('access.error.password')
    return
  }
  if (isRegistering.value && password.value !== confirmPassword.value) {
    errorMessage.value = t('access.error.confirm')
    return
  }

  busy.value = true
  try {
    const user = isRegistering.value
      ? await registerWithUsername(cleanUsername, password.value)
      : await loginWithUsername(cleanUsername, password.value)
    emit('authenticated', user)
  } catch (error) {
    errorMessage.value = error.message || t('access.error.generic')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <main class="access-page" :dir="direction" :lang="language">
    <RouterLink to="/" class="access-brand">OJANLI<span>.</span></RouterLink>
    <LanguageToggle class="access-language" />

    <section class="access-card">
      <div class="access-mark">m<span>.</span></div>
      <p class="access-eyebrow">{{ t('access.eyebrow') }}</p>
      <h1>{{ t(isRegistering ? 'access.register.title' : 'access.login.title') }}</h1>
      <p class="access-copy">
        {{ t(isRegistering ? 'access.register.copy' : 'access.login.copy') }}
      </p>

      <div v-if="!isAuthConfigured" class="setup-message" role="status">
        {{ t('access.setup') }}
      </div>

      <form class="access-form" @submit.prevent="submit">
        <label>
          <span>{{ t('access.username') }}</span>
          <input v-model="username" name="username" autocomplete="username" :placeholder="t('access.username.placeholder')" required />
        </label>
        <label>
          <span>{{ t('access.password') }}</span>
          <input
            v-model="password"
            name="password"
            :autocomplete="isRegistering ? 'new-password' : 'current-password'"
            type="password"
            :placeholder="t('access.password.placeholder')"
            minlength="8"
            required
          />
        </label>
        <label v-if="isRegistering">
          <span>{{ t('access.confirm') }}</span>
          <input
            v-model="confirmPassword"
            name="confirm-password"
            autocomplete="new-password"
            type="password"
            :placeholder="t('access.confirm.placeholder')"
            minlength="8"
            required
          />
        </label>

        <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
        <button class="submit-button" type="submit" :disabled="busy || !isAuthConfigured">
          {{ busy ? t('access.busy') : t(isRegistering ? 'access.register.submit' : 'access.login.submit') }}
        </button>
      </form>

      <button
        class="mode-toggle"
        type="button"
        @click="mode = isRegistering ? 'login' : 'register'; errorMessage = ''"
      >
        {{ t(isRegistering ? 'access.register.switch' : 'access.login.switch') }}
      </button>
      <p class="privacy-note">{{ t('access.privacy') }}</p>
    </section>
  </main>
</template>

<style scoped>
.access-page {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 72px 20px 28px;
  background: #f6f5ef;
  color: #30352c;
  font-family: 'IRANSansWeb', Tahoma, sans-serif;
}

.access-brand {
  position: absolute;
  top: 27px;
  inset-inline-start: 32px;
  color: #30352c;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-decoration: none;
}
.access-language { position: absolute; top: 27px; inset-inline-end: 32px; }

.access-brand span,
.access-mark span { color: #78815b; }

.access-card {
  width: min(100%, 405px);
  padding: 32px;
  border: 1px solid #e9e7df;
  border-radius: 13px;
  background: #fbfaf7;
  box-shadow: 0 18px 54px rgb(54 57 43 / 5%);
}

.access-mark {
  display: grid;
  width: 43px;
  height: 43px;
  place-items: center;
  border-radius: 12px;
  background: #eeefe7;
  color: #626b48;
  font-family: Georgia, serif;
  font-size: 25px;
}

.access-eyebrow { margin: 21px 0 5px; color: #929388; font-size: 10px; }
h1 { margin: 0; font-size: 21px; font-weight: 600; }
.access-copy { margin: 7px 0 22px; color: #85877d; font-size: 11px; line-height: 1.8; }
.setup-message { margin: 0 0 17px; padding: 10px 12px; border: 1px solid #e7dfc8; border-radius: 7px; background: #f6f1e4; color: #786a44; font-size: 10px; line-height: 1.8; }
.access-form { display: grid; gap: 13px; }
.access-form label { display: grid; gap: 6px; }
.access-form label span { color: #67695f; font-size: 10px; }
.access-form input { width: 100%; padding: 11px 12px; border: 1px solid #e7e5dc; border-radius: 7px; outline: none; background: #fffefa; color: #30352c; font: inherit; font-size: 11px; }
.access-form input:focus { border-color: #9ba384; box-shadow: 0 0 0 3px rgb(120 129 91 / 10%); }
.form-error { margin: 0; color: #a6463d; font-size: 10px; line-height: 1.8; }
.submit-button { min-height: 42px; margin-top: 2px; border: 0; border-radius: 7px; background: #78815b; color: white; cursor: pointer; font: inherit; font-size: 11px; transition: background 150ms ease; }
.submit-button:hover:not(:disabled) { background: #626b48; }
.submit-button:disabled { cursor: not-allowed; opacity: 0.55; }
.mode-toggle { display: block; margin: 17px auto 0; padding: 4px; border: 0; background: transparent; color: #68734e; cursor: pointer; font: inherit; font-size: 10px; }
.privacy-note { margin: 17px 0 0; color: #a0a197; font-size: 9px; text-align: center; }

@media (max-width: 480px) {
  .access-card { padding: 26px 21px; }
  .access-brand { inset-inline-start: 21px; }
  .access-language { inset-inline-end: 21px; }
}
</style>
