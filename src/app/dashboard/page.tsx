import { Suspense } from "react";
import { redirect } from "next/navigation";
import { signOut } from "@/features/auth/actions";
import { createClient } from "@/lib/supabase/server";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="p-8 text-zinc-700" aria-live="polite">
          Loading your account…
        </main>
      }
    >
      <AuthenticatedDashboard />
    </Suspense>
  );
}

async function AuthenticatedDashboard() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error) {
    throw new Error("Unable to verify your sign-in. Please try again.");
  }

  const userId = data?.claims?.sub;
  if (typeof userId !== "string") {
    redirect("/");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("email, full_name, role")
    .eq("id", userId)
    .single();

  if (profileError) {
    console.error("Could not load the signed-in user's profile:", profileError.code);
    throw new Error("Your profile could not be loaded. Please try again later.");
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 text-zinc-950">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
            Campus Peer Tutor Portal
          </p>
          <h1 className="mt-2 text-3xl font-bold">
            Welcome, {profile.full_name ?? "student"}
          </h1>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="rounded-lg border border-zinc-300 px-4 py-2 font-medium hover:bg-zinc-100"
          >
            Sign out
          </button>
        </form>
      </header>
      <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Account</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-[8rem_1fr]">
          <dt className="text-zinc-500">Email</dt>
          <dd>{profile.email ?? "Not available"}</dd>
          <dt className="text-zinc-500">Access role</dt>
          <dd className="capitalize">{profile.role}</dd>
        </dl>
      </section>
    </main>
  );
}
