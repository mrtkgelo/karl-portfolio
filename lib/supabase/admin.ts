import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function requirePortfolioAdmin() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) return null;

  const { data: admin, error: adminError } = await supabase
    .from("portfolio_admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError) {
    throw new Error(`Could not verify portfolio access: ${adminError.message}`);
  }

  return admin ? { supabase, user } : null;
}
