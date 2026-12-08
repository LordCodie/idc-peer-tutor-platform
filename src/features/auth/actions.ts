"use server";

import { redirect } from "next/navigation";
import type { AuthActionState } from "./action-state";
import { getAppOrigin } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function requestSignInLink(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const emailValue = formData.get("email");
  const fullNameValue = formData.get("fullName");

  if (typeof emailValue !== "string" || typeof fullNameValue !== "string") {
    return { error: "Enter your name and a valid email address." };
  }

  const email = emailValue.trim().toLowerCase();
  const fullName = fullNameValue.trim();
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    fullName.length < 2 ||
    fullName.length > 100
  ) {
    return { error: "Enter your name and a valid email address." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${getAppOrigin()}/auth/callback`,
      shouldCreateUser: true,
      data: { full_name: fullName },
    },
  });

  if (error) {
    console.error("Supabase sign-in link request failed:", error.code);
    return { error: "We couldn't send a sign-in link. Please try again later." };
  }

  return {
    message: "If this email can sign in, a secure link will arrive shortly.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Supabase sign-out failed:", error.code);
    throw new Error("Could not sign out. Please try again.");
  }

  redirect("/");
}
