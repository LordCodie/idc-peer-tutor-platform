import Link from "next/link";

export default function AuthErrorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 text-zinc-950">
      <section className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Sign-in link could not be verified</h1>
        <p className="mt-3 text-zinc-600">
          The link may have expired or already been used. Return to sign-in to
          request another one.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-indigo-700 px-4 py-2.5 font-semibold text-white hover:bg-indigo-800"
        >
          Return to sign in
        </Link>
      </section>
    </main>
  );
}
