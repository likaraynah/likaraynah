# Supabase

This repository is a GitHub profile README plus a Vite + React portfolio. It is linked to the hosted Supabase project **likaraynah**.

| | |
| --- | --- |
| Project ref | `pfrijebuxtlpynqccjgx` |
| Region | `ap-southeast-1` |
| Project URL | `https://pfrijebuxtlpynqccjgx.supabase.co` |
| Local CLI id | `likaraynah` (`supabase/config.toml`) |

The browser client uses the **publishable** key only. Do not commit a `service_role` or secret key.

## Local setup

1. Install the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started).
2. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

3. Sign in and link this checkout to the hosted project:

   ```bash
   supabase login
   supabase link --project-ref pfrijebuxtlpynqccjgx
   ```

4. Start a local stack (Docker required) and apply migrations:

   ```bash
   supabase start
   supabase db reset
   ```

## Run migrations against the hosted project

The first migration, `20261229155006_create_guestbook_entries`, is already applied on the hosted project `pfrijebuxtlpynqccjgx`. It is recorded in the remote migration history as version `20261229155006` (`create_guestbook_entries`). `supabase db push` will skip it and apply only later migrations.

After linking:

```bash
supabase db push --yes --remote
```

That migration creates `public.guestbook_entries` with Row Level Security enabled. Anonymous visitors can read notes and insert a short name + message. They cannot update or delete rows.

## GitHub Actions

`.github/workflows/supabase-migrations.yml` runs `supabase db push` on push to `main`. Add these repository secrets first:

- `SUPABASE_ACCESS_TOKEN` — a [personal access token](https://supabase.com/docs/guides/platform/personal-access-tokens) scoped to this project
- `SUPABASE_DB_PASSWORD` — the database password for project `pfrijebuxtlpynqccjgx`

If either secret is missing, the workflow skips the push and still succeeds.

## Portfolio client

The React app reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (see `.env.example`). `src/lib/supabase.js` creates the `@supabase/supabase-js` client. The Guestbook page reads and writes `guestbook_entries`.

On Vercel, set those two `VITE_` variables for the **likaraynah** project so production builds include them. The publishable key is safe to expose in the browser; a secret/service_role key is not.

If the env vars are missing at build time, the client falls back to the same public URL and publishable key so the guestbook can still load.
