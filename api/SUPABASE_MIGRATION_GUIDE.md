# Supabase Architecture Guide

AmraSetu now uses Supabase for authentication, PostgreSQL data, user profiles, session handling, token verification, and role-based access.

## Package Changes

Install dependencies from each app folder:

```bash
cd server
npm install

cd ../client
npm install
```

Required packages:

- Server: `express`, `cors`, `dotenv`, `@supabase/supabase-js`
- Client: `react`, `react-dom`, `react-router-dom`, `@supabase/supabase-js`, `axios`

## Environment

Create `server/.env`:

```bash
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Create `client/.env`:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_API_URL=http://localhost:5000/api
```

Keep `SUPABASE_SERVICE_ROLE_KEY` on the server only.

## Database Setup

1. Open the Supabase SQL editor.
2. Run the full contents of `SUPABASE_SCHEMA.sql`.
3. Enable anonymous sign-ins in the Supabase Auth provider settings if guest login should be available.
4. Confirm email/password sign-ins are enabled.

The schema creates these tables:

- `users`
- `complaints`
- `departments`
- `schemes`
- `offices`
- `notifications`
- `feedback`

It also creates foreign keys, timestamps, indexes, profile creation triggers, complaint numbers, and RLS policies.

## Folder Structure

```text
client/
  src/
    components/ProtectedRoute.jsx
    context/Authcontext.js
    hooks/useAuth.js
    lib/supabase.js
    services/authService.js
    pages/Login.jsx
    pages/Register.jsx
    pages/ProfilePage.jsx
    pages/Dashboard.jsx
server/
  config/supabase.js
  controller/auth.js
  controller/resources.js
  middleware/verifySupabaseToken.js
  routes/auth/Auth.js
  routes/resources.js
  server.js
SUPABASE_SCHEMA.sql
```

## Auth Flow

- Signup: `supabase.auth.signUp()` creates the auth user and `users` profile.
- Login: `supabase.auth.signInWithPassword()` persists the browser session.
- Logout: `supabase.auth.signOut()` clears the browser session.
- Guest login: `supabase.auth.signInAnonymously()` creates an anonymous user and a `guest` profile.
- Guest upgrade: `supabase.auth.updateUser({ email, password })` attaches credentials, then `/api/auth/upgrade` marks the profile as `verified_user`.
- Backend token checks: `supabaseAdmin.auth.getUser(accessToken)` validates the JWT.

## API Examples

Authenticated requests need the current Supabase access token:

```js
const { data: { session } } = await supabase.auth.getSession();

const response = await fetch("http://localhost:5000/api/complaints", {
  headers: {
    Authorization: `Bearer ${session.access_token}`,
  },
});
```

Create a complaint:

```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Authorization: Bearer <access-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "department_id": "<department-id>",
    "title": "Street light issue",
    "description": "The light near my lane is not working.",
    "priority": "medium"
  }'
```

Load current profile:

```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <access-token>"
```

## Running Locally

```bash
cd server
npm run dev

cd ../client
npm run dev
```

Server health check:

```bash
curl http://localhost:5000/health
```
