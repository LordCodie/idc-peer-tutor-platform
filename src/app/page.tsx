import { LoginForm } from "@/features/auth/components/login-form";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 text-zinc-950">
      <section className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
          Campus Peer Tutor Portal
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          Learn and build together.
        </h1>
        <p className="mt-3 text-zinc-600">
          Enter your name and email to receive a secure, passwordless sign-in link.
          New accounts start with student access.
        </p>
        <LoginForm />
        <p className="mt-6 text-xs leading-5 text-zinc-500">
          Tutor and supervisor access is assigned by an administrator, not during
          sign-up.
        </p>
      </section>
    </main>
  );
}
