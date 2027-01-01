<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AccountAccess from '../components/AccountAccess.vue'
import MyLifeDashboard from './MyLifeDashboard.vue'
import { supabase } from '../services/auth.js'
import { direction, language, t } from '../services/locale.js'

const loading = ref(true)
const user = ref(null)
let authSubscription

onMounted(async () => {
  if (!supabase) {
    loading.value = false
    return
  }

  const { data, error } = await supabase.auth.getSession()
  user.value = error ? null : data.session?.user || null
  loading.value = false

  const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user || null
  })
  authSubscription = listener.subscription
})

onBeforeUnmount(() => authSubscription?.unsubscribe())

const handleAuthenticated = (authenticatedUser) => {
  user.value = authenticatedUser
}

const logout = async () => {
  if (supabase) await supabase.auth.signOut()
}
</script>

<template>
  <div v-if="loading" class="auth-loading" :dir="direction" :lang="language">{{ t('auth.loading') }}</div>
  <AccountAccess v-else-if="!user" @authenticated="handleAuthenticated" />
  <MyLifeDashboard v-else :username="user.user_metadata?.username || t('auth.user')" @logout="logout" />
</template>

<style scoped>
.auth-loading { display: grid; min-height: 100vh; place-items: center; background: #f6f5ef; color: #78815b; font-family: 'IRANSansWeb', Tahoma, sans-serif; font-size: 12px; }
</style>
