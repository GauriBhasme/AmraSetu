# AmraSetu
AmraSetu is an AI-powered, community-driven digital platform for Amravati. The app uses React, Express, and Supabase for authentication, PostgreSQL data, user profiles, sessions, token verification, and role-based access.

- Understands user queries in Marathi and English
- Fetches real-time data from APIs and verified community sources
- Uses AI to recommend the best option instead of showing generic listings
- Allows verified businesses and organizations to contribute updates
- Maintains platform trust using AI moderation and trust scoring

The system is designed as a controlled community platform rather than an open social network.

## Frontend
- React + Vite
- Supabase browser client
- React Router protected routes

## Backend
- Node.js + Express
- Supabase service-role client for secure server-side operations
- Supabase JWT verification middleware

## Setup

1. Create a Supabase project.
2. Run `SUPABASE_SCHEMA.sql` in the Supabase SQL editor.
3. Copy `server/.env.example` to `server/.env` and fill in Supabase keys.
4. Copy `client/.env.example` to `client/.env` and fill in public Supabase values.
5. Install and run both apps:

```bash
cd server
npm install
npm run dev

cd ../client
npm install
npm run dev
```

See `SUPABASE_MIGRATION_GUIDE.md` for schema, routes, API examples, and auth flow notes.

## Impact 
AmraSetu can:

- Improve accessibility of local information
- Support local businesses and organizations
- Increase trust in digital recommendations
- Enhance citizen engagement
- Promote digital inclusion in Marathi-speaking communities
