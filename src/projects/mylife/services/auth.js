import { createClient } from '@supabase/supabase-js'
import { t } from './locale.js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const apiBase = import.meta.env.VITE_MYLIFE_API_BASE || 'http://localhost:3001/api'

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: false,
          persistSession: true,
        },
      })
    : null

const isApiConfigured = Boolean(import.meta.env.DEV || import.meta.env.VITE_MYLIFE_API_BASE)
export const isAuthConfigured = Boolean(supabase && isApiConfigured)

async function requestSession(path, payload) {
  if (!isAuthConfigured || !supabase) {
    throw new Error(t('access.error.unconfigured'))
  }

  let response
  try {
    response = await fetch(`${apiBase}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(t('access.error.network'))
  }

  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const messageKey = response.status === 409
      ? 'access.error.taken'
      : response.status === 401
        ? 'access.error.credentials'
        : response.status === 429
          ? 'access.error.limited'
          : 'access.error.login'
    throw new Error(t(messageKey))
  }

  const { error } = await supabase.auth.setSession({
    access_token: result.session.access_token,
    refresh_token: result.session.refresh_token,
  })

  if (error) throw new Error(t('access.error.session'))
  return result.user
}

export function registerWithUsername(username, password) {
  return requestSession('/auth/register', { username, password })
}

export function loginWithUsername(username, password) {
  return requestSession('/auth/login', { username, password })
}
