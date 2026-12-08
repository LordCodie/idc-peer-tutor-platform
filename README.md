# Campus Peer-Tutoring & Automated Coding Portal

The application uses Next.js App Router, TypeScript, Tailwind CSS, and Supabase.
It currently includes passwordless email sign-in and the initial profile/RLS
migration.

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project

## Configure Supabase

1. Copy `.env.example` to `.env.local` if you do not already have a local env
   file. Set `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000`, then replace the
   Supabase URL and public anon/publishable key placeholders.
2. In Supabase, enable the email auth provider. Set the Site URL to
   `http://localhost:3000` and add
   `http://localhost:3000/auth/callback` to the redirect URL allowlist.
3. Apply [`supabase/migrations/20261208100600_create_profiles_and_roles.sql`](./supabase/migrations/20261208100600_create_profiles_and_roles.sql)
   through the Supabase SQL Editor before allowing sign-ups. The auth trigger
   creates each new user's profile with the `student` role.
4. Start the app:

   ```bash
   npm install
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). For deployment, configure
the production site URL and its exact `/auth/callback` redirect in Supabase and
the hosting environment.

`SUPABASE_SERVICE_ROLE_KEY` and Judge0 credentials are not required for this
auth flow. Keep service-role and Judge0 secrets server-only; never commit
`.env.local`.

Run checks with:

```bash
npm run lint
npx tsc --noEmit
npm run build
```
