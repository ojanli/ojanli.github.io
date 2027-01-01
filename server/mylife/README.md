# MyLife account API

This small API lets MyLife users register and sign in with a username and password. Supabase Auth stores password hashes; the browser only keeps the Supabase access and refresh tokens so the session can be restored and refreshed. The service-role key stays on this server.

## Local setup

1. Create a Supabase project and run `supabase/migrations/202701010001_profiles.sql` in its SQL editor.
2. Copy `.env.example` to `.env` and fill in the project URL, anon key, and service-role key. Keep `.env` private.
3. From `server/mylife`, run `npm install`, then `npm run dev`.
4. In the repository root, copy `.env.example` to `.env` and set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_MYLIFE_API_BASE=http://localhost:3001/api`.
5. Restart Vite after changing environment values.

Usernames are case-insensitive and accept 3–24 English letters, digits, and underscores. Passwords must have at least 8 characters. Accounts use an internal non-deliverable address for Supabase's email/password auth, so email recovery and email verification are not available in this username-only version. A forgotten password currently requires an administrator to reset it in Supabase.

For production, deploy this API to a Node host, set `FRONTEND_ORIGINS` to the exact site origin, and configure the same frontend variables in the GitHub Pages build. Never put `SUPABASE_SERVICE_ROLE_KEY` in frontend variables or Git.
