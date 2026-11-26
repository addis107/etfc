"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <main className="mx-auto w-full max-w-sm px-5 py-12 md:py-20">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red display text-2xl font-bold">
          E
        </div>
        <h1 className="display text-3xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">Log in to make your picks</p>
      </div>

      <form action={action} className="space-y-4">
        <Field label="Phone number" name="phone" type="tel" placeholder="0912345678" />
        <Field label="Password" name="password" type="password" placeholder="••••••••" />

        {state?.error && (
          <p className="rounded-lg bg-red/10 px-3 py-2 text-center text-sm text-red">
            {state.error}
          </p>
        )}

        <button
          disabled={pending}
          className="w-full rounded-xl bg-red py-4 text-base font-bold text-white disabled:opacity-60"
        >
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        New here?{" "}
        <Link href="/signup" className="font-semibold text-red">
          Create an account
        </Link>
      </p>
    </main>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-muted">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={type === "password" ? "current-password" : "tel"}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-base outline-none focus:border-red"
      />
    </label>
  );
}
