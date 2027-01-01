import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { createClient } from '@supabase/supabase-js'

const required = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY']
const missing = required.filter((name) => !process.env[name])
if (missing.length) throw new Error(`Missing server environment variables: ${missing.join(', ')}`)

const origins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})
const publicAuth = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})
const app = express()

app.disable('x-powered-by')
app.use(helmet())
app.use(cors({ origin: origins, methods: ['GET', 'POST'], allowedHeaders: ['Content-Type'] }))
app.use(express.json({ limit: '10kb' }))

const accountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please wait a little and try again.' },
})

function validCredentials(req, res, next) {
  const { username, password } = req.body || {}
  if (typeof username !== 'string' || !/^[a-z0-9_]{3,24}$/i.test(username.trim())) {
    return res.status(400).json({ message: 'Username must be 3–24 English letters, numbers, or underscores.' })
  }
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    return res.status(400).json({ message: 'Password must be between 8 and 128 characters.' })
  }
  req.account = { username: username.trim().toLowerCase(), password }
  next()
}

function accountEmail(username) {
  return `${username}@users.mylife.invalid`
}

function sendSession(res, data) {
  return res.json({
    user: data.user,
    session: {
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
    },
  })
}

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.post('/api/auth/register', accountLimiter, validCredentials, async (req, res) => {
  const { username, password } = req.account
  const { data, error } = await admin.auth.admin.createUser({
    email: accountEmail(username),
    password,
    email_confirm: true,
    user_metadata: { username },
  })

  if (error) {
    if (error.code === 'email_exists' || error.message?.toLowerCase().includes('already')) {
      return res.status(409).json({ message: 'That username is already in use.' })
    }
    console.error('Account registration failed:', error.message)
    return res.status(500).json({ message: 'Could not create the account. Please try again.' })
  }

  const { data: signedIn, error: signInError } = await publicAuth.auth.signInWithPassword({
    email: accountEmail(username),
    password,
  })
  if (signInError || !signedIn.session) {
    console.error('New account sign-in failed:', signInError?.message)
    return res.status(500).json({ message: 'Account created, but sign-in failed. Please sign in.' })
  }
  return sendSession(res, signedIn)
})

app.post('/api/auth/login', accountLimiter, validCredentials, async (req, res) => {
  const { username, password } = req.account
  const { data, error } = await publicAuth.auth.signInWithPassword({
    email: accountEmail(username),
    password,
  })
  if (error || !data.session) return res.status(401).json({ message: 'Username or password is incorrect.' })
  return sendSession(res, data)
})

app.use((error, _req, res, _next) => {
  console.error('MyLife API request failed:', error.message)
  res.status(500).json({ message: 'Something went wrong. Please try again.' })
})

const port = Number(process.env.PORT || 3001)
app.listen(port, () => console.log(`MyLife API listening on port ${port}`))
