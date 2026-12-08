# PROJECT STATE — CAMPUS PEER-TUTORING PORTAL

Last Updated: 2026-12-08
Current Phase: Phase 1 — Foundation & Authentication
Overall Status: In Progress

## 1. Technology Stack

- Frontend: Next.js 16.5.1 App Router, React 19.3.1
- Language: TypeScript 5.9.3 (strict mode)
- Styling: Tailwind CSS 4.3.3
- Database/authentication: Supabase PostgreSQL / Supabase Auth
- Code execution: Judge0 CE remains the preferred future engine; implementation is deferred
- Hosting: Vercel Free Tier
- Package manager: npm (lockfile committed with the setup)
- Linting: ESLint 9.39.5 / eslint-config-next 16.5.1

## 2. Implementation Status

| Module | Status | Notes |
|---|---|---|
| Project setup | Completed | Next.js App Router, TypeScript, Tailwind CSS, ESLint, npm scripts, and `@supabase/ssr` / `@supabase/supabase-js` are installed. |
| Authentication | In Progress | Passwordless email sign-in, callback exchange, sign-out, session refresh proxy, and server-verified dashboard are implemented. Supabase provider/redirect configuration and live verification remain. |
| User profiles | In Progress | Initial profile migration and dashboard display are authored. The migration has not been applied or verified against a live Supabase project. |
| Role-based access | In Progress | New profiles default to student and ordinary profile updates cannot change the role. Supervisor profile-read access is authored in RLS but not active until the migration is applied. |
| Database migrations | In Progress | `20261208100600_create_profiles_and_roles.sql` is authored and not yet applied. |
| RLS policies | In Progress | Profile select/update policies are authored; live policy behavior is not verified. |
| Problem repository | Pending | Not implemented. |
| Code editor | Pending | Not implemented. |
| Judge0 integration | Deferred | Not implemented; do not run Judge0 in Codespaces. Revisit after core tutoring workflows and isolated hosting are ready. |
| Automated grading | Deferred | Blocked on selecting and provisioning a secure, cost-appropriate execution host. |
| Discussions | Pending | Not implemented. |
| Submission reviews | Pending | Not implemented. |
| Tutoring sessions | Pending | Not implemented. |
| Tutor audit logging | Pending | Not implemented. |
| CSV export | Pending | Not implemented. |
| Supervisor dashboard | Pending | Not implemented. |

## 3. Database Status

- Confirmed in source: `profiles` table only.
- Implemented/active remote tables: None confirmed.
- Migrations authored: `20261208100600_create_profiles_and_roles.sql`.
- Migration application status: Not applied/verified.
- Active database tables and RLS policies: None confirmed.
- Supabase public URL/key and local app URL are present in ignored `.env.local`;
  credentials have not been tested against Supabase.
- Authored role enum: `student`, `tutor`, `supervisor`.
- Authored profile trigger: creates each new auth user with the `student` role.
- Authored profile protections: users can update only permitted profile fields;
  role, email, and timestamps are not exposed to ordinary profile updates.

## 4. Confirmed Architecture Decisions

| Decision | Reason |
|---|---|
| Next.js App Router with TypeScript | Approved application framework and language. |
| Tailwind CSS | Approved styling framework. |
| Supabase PostgreSQL and Supabase Auth | Approved database and authentication platform. |
| Judge0 CE | Preferred future isolated execution engine; integration is deferred until core workflows are ready and secure hosting is available. |
| Vercel Free Tier | Approved hosting target. |
| Passwordless email/OTP | Implemented authentication approach; university restrictions remain configurable and pending. |
| Server-side role enforcement | Role changes are not granted to ordinary users; role assignment is an administrator/privileged operation. |

## 5. Environment Configuration

Variable names (values must be supplied locally and never committed):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `JUDGE0_API_URL`
- `JUDGE0_API_KEY`

Status: Supabase public URL/key and local site URL configured locally; service
role and Judge0 values remain placeholders. Judge0 credentials are not needed
while execution is deferred. Remote credentials are not verified.

Current implementation files:

- Sign-in form: `src/features/auth/components/login-form.tsx`
- Auth server actions and action state: `src/features/auth/actions.ts` and
  `src/features/auth/action-state.ts`
- Auth callback: `src/app/auth/callback/route.ts`
- Protected dashboard: `src/app/dashboard/page.tsx`
- Supabase server/browser clients: `src/lib/supabase/server.ts` and
  `src/lib/supabase/client.ts`
- Public configuration validation: `src/lib/supabase/config.ts`
- Session refresh proxy: `src/proxy.ts`
- Generated/maintained profile types: `src/types/database.ts`

Folder organization: Next.js route entry points remain under `src/app`; the
authentication UI and actions are grouped under `src/features/auth`. Shared
Supabase clients and configuration remain under `src/lib/supabase`, and database
migrations remain under `supabase/migrations`.

## 6. Current Bugs and Technical Debt

- The profile migration has not been applied to the Supabase database.
- Supabase email provider and callback redirect allowlist must be configured
  before sign-in can be end-to-end tested.
- University email-domain restrictions/invitation controls are not implemented;
  sign-ups currently default to the student role.
- The dashboard assumes the profile row exists and throws a visible error if it
  cannot be loaded; this is dependent on successful migration-trigger execution.
- No automated test suite is currently configured beyond lint, type checking, and
  production build.

## 7. Recently Completed Work

- Initialized the Next.js App Router application with TypeScript strict mode,
  Tailwind CSS, ESLint and npm scripts.
- Added `@supabase/ssr` and `@supabase/supabase-js` for the planned Supabase
  integration.
- Added an environment-variable template and local development instructions.
- Verified the scaffold with lint, TypeScript, production build, and a
  production-dependency audit.
- Implemented Supabase SSR/browser clients, validated environment access,
  session-refresh proxy, passwordless email sign-in/callback, sign-out, and a
  server-verified dashboard.
- Authored the initial profiles and roles migration with profile creation
  trigger, role immutability for users, and RLS policies.
- Preserved the existing project architecture; no database or auth behavior has
  been assumed to be active before applying its migration.
- Ran lint, TypeScript type checking, and a production build successfully.

## 8. Current Development Task

Task: Implement Supabase authentication and the profile/RLS foundation.

Status: Code complete; awaiting Supabase dashboard configuration and migration
application for end-to-end verification.

Verification: `npm run lint`, `npx tsc --noEmit`, and `npm run build` passed.
Earlier `npm audit --omit=dev` reported zero vulnerabilities.

## 9. Next Development Task

Apply the initial migration and configure the Supabase email provider,
`http://localhost:3000` Site URL, and `/auth/callback` redirect allowlist. Then
test email sign-in, profile creation, protected dashboard access, and sign-out.
After that, implement managed role assignment and configurable university
email/invitation restrictions, then continue with the core problem, discussion,
and tutor workflows. Defer automated execution until those workflows are ready
and a secure, cost-appropriate isolated host has been selected.

## 10. Important Notes for the Next LLM Session

- Only project documentation existed before the application scaffold was added.
- `.env.local` is private and ignored by Git; do not print or commit it.
- The migration file is not proof that the remote schema has been applied.
- Do not allow ordinary users to assign tutor or supervisor roles.
- Keep service-role and Judge0 API keys server-only.
- Do not run Judge0 in Codespaces or expose its API through a public forwarded
  port; execution is deferred pending dedicated isolated hosting.
