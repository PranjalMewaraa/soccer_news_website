"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { loginAction } from "../auth-actions";

function LoginForm() {
  const params = useSearchParams();
  const from = params.get("from") ?? "/admin";
  const [state, action, pending] = useActionState(loginAction, {});

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <span className="grid mx-auto h-12 w-12 place-items-center rounded-lg brand-gradient text-xl font-black text-white">
            G
          </span>
          <h1 className="mt-3 text-2xl font-extrabold">
            Goal<span className="text-brand">Wire</span> Admin
          </h1>
          <p className="text-sm text-muted">Sign in to manage content</p>
        </div>

        <form action={action} className="card space-y-4 p-6">
          <input type="hidden" name="from" value={from} />
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-semibold"
            >
              Admin password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoFocus
              required
              className="w-full rounded-md border border-border px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              placeholder="••••••••"
            />
          </div>

          {state?.error && (
            <p className="rounded bg-brand/10 px-3 py-2 text-sm text-brand">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-md brand-gradient py-2 font-bold text-white transition hover:opacity-95 disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
