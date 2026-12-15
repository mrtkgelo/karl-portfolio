"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signInAction } from "@/app/studio/actions";

export default function StudioLoginPage() {
  const [error, action, pending] = useActionState(signInAction, null);
  const isConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  return (
    <main className="studio-login">
      <Link className="studio-back-link" href="/">
        <span aria-hidden="true">←</span> Back to portfolio
      </Link>
      <section className="studio-login-card">
        <p className="studio-eyebrow">PRIVATE WORKSPACE / KARL.M</p>
        <h1>Portfolio studio<span>.</span></h1>
        <p className="studio-muted">
          Sign in with the editor account that was added in Supabase.
        </p>
        {!isConfigured && (
          <p className="studio-form-error" role="status">
            Add the Supabase settings in <code>.env.local</code> before signing in.
          </p>
        )}
        <form action={action} className="studio-login-form">
          <label>
            <span>Email address</span>
            <input
              autoComplete="username"
              name="email"
              type="email"
              required
            />
          </label>
          <label>
            <span>Password</span>
            <input
              autoComplete="current-password"
              name="password"
              type="password"
              required
            />
          </label>
          {error && (
            <p className="studio-form-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="studio-primary-button"
            disabled={pending || !isConfigured}
          >
            {pending ? "Checking access…" : "Sign in"}
          </button>
        </form>
        <p className="studio-login-note">
          Access is restricted to accounts explicitly approved for this portfolio.
        </p>
      </section>
    </main>
  );
}
