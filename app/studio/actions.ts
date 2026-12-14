"use server";

import { revalidatePath, refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  isSupabaseConfigured,
  parsePortfolioContent,
} from "@/lib/portfolio-content";
import { requirePortfolioAdmin } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signInAction(
  _previous: string | null,
  formData: FormData,
): Promise<string | null> {
  if (!isSupabaseConfigured()) {
    return "Add the Supabase project URL and anon key before signing in.";
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return "Enter your email and password.";

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) return "Sign-in failed. Check your credentials and try again.";
  if (!data.user) return "Sign-in did not return an account. Try again.";

  const { data: admin, error: adminError } = await supabase
    .from("portfolio_admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (adminError) {
    throw new Error(`Could not verify portfolio access: ${adminError.message}`);
  }
  if (!admin) {
    await supabase.auth.signOut();
    return "This account does not have portfolio editor access.";
  }

  redirect("/studio");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`Could not sign out: ${error.message}`);
  redirect("/studio/login");
}

export type SaveResult = { ok: boolean; message: string };

export async function savePortfolioAction(
  _previous: SaveResult,
  formData: FormData,
): Promise<SaveResult> {
  const access = await requirePortfolioAdmin();
  if (!access) {
    return { ok: false, message: "Your session expired. Sign in again." };
  }

  const rawContent = formData.get("content");
  if (typeof rawContent !== "string" || rawContent.length > 1_000_000) {
    return { ok: false, message: "Portfolio data is missing or too large." };
  }

  let content: ReturnType<typeof parsePortfolioContent>;
  try {
    content = parsePortfolioContent(JSON.parse(rawContent) as unknown);
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error ? error.message : "Portfolio data is invalid.",
    };
  }

  const { error } = await access.supabase.from("portfolio_content").upsert(
    { id: "default", content, updated_by: access.user.id },
    { onConflict: "id" },
  );
  if (error) {
    return { ok: false, message: `Could not save changes: ${error.message}` };
  }

  revalidatePath("/", "layout");
  refresh();
  return { ok: true, message: "Saved. Your public portfolio is updated." };
}
