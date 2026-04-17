# Supabase Setup

This directory contains the database schema and seed data for Ottoman Times.

## Files

- `migrations/0001_initial.sql` — Tables, enums, indexes, RLS policies, triggers, RPC functions
- `seed.sql` — Categories, sample authors (placeholder profiles), demo articles

## Quick Start

### Option A: Supabase Cloud (recommended)

1. Create a new project at https://supabase.com
2. Copy the project URL and anon key into `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
   ```
3. In the Supabase Dashboard → SQL Editor, paste & run `migrations/0001_initial.sql`
4. Then paste & run `seed.sql`

### Option B: Supabase CLI

```bash
supabase start
supabase db push
psql "$DATABASE_URL" -f supabase/seed.sql
```

## Notes

- Placeholder profile UUIDs (`00000000-…-000000000001` etc.) should be replaced
  once real editors sign up. The `on conflict do nothing` guard prevents
  duplication.
- The app currently falls back to mock data when `NEXT_PUBLIC_SUPABASE_URL` is
  not set, so the site remains fully functional without a backend.
