import { NextResponse, type NextRequest } from "next/server";
import { getAppOrigin } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (!code) {
    return NextResponse.redirect(new URL("/auth/error", getAppOrigin()));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("Supabase callback exchange failed:", error.code);
    return NextResponse.redirect(new URL("/auth/error", getAppOrigin()));
  }

  return NextResponse.redirect(new URL("/dashboard", getAppOrigin()));
}
