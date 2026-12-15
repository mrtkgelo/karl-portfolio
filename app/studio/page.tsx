import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import { defaultPortfolioContent, getPortfolioContent, isSupabaseConfigured } from "@/lib/portfolio-content";
import { requirePortfolioAdmin } from "@/lib/supabase/admin";
import StudioEditor from "@/app/studio/studio-editor";

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="studio-loading">Opening your studio…</div>}>
      <StudioContent />
    </Suspense>
  );
}

async function StudioContent() {
  await io();

  if (!isSupabaseConfigured()) {
    return (
      <main className="studio-setup">
        <p className="studio-eyebrow">STUDIO SETUP REQUIRED</p>
        <h1>Connect your content store<span>.</span></h1>
        <p>
          Add your Supabase project URL and anon key to <code>.env.local</code>,
          then apply <code>supabase/setup.sql</code>. The setup guide in README
          walks through creating your private editor account.
        </p>
        <Link className="studio-primary-button" href="/">Back to portfolio</Link>
      </main>
    );
  }

  const access = await requirePortfolioAdmin();
  if (!access) redirect("/studio/login");

  const content = await getPortfolioContent();
  return (
    <StudioEditor
      initialContent={content ?? defaultPortfolioContent}
      email={access.user.email ?? "Editor"}
    />
  );
}
