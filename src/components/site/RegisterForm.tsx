"use client";

import { useState } from "react";

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", hint: "" },
  { name: "email", label: "Email", type: "email", hint: "" },
  { name: "phone", label: "Phone Number", type: "tel", hint: "" },
  { name: "password", label: "Password", type: "password", hint: "8+ characters, letters & numbers." },
  { name: "confirm", label: "Confirm Password", type: "password", hint: "" },
];

export default function RegisterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="rounded-2xl border border-success/40 bg-success/10 p-8 text-center">
        <p className="display text-2xl uppercase text-white">Account Created</p>
        <p className="mt-2 text-sm text-muted">Welcome to ETFC — you can now buy tickets and shop official merchandise.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="rounded-2xl border border-line bg-card p-6 md:p-8"
    >
      <p className="eyebrow">Join ETFC</p>
      <h2 className="display mt-2 text-2xl uppercase text-white">Create Your Account</h2>
      <p className="mt-1 text-sm text-muted">Create your account to buy tickets and shop official merchandise.</p>

      <div className="mt-6 space-y-4">
        {FIELDS.map((f) => (
          <label key={f.name} className="block">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
              {f.label} <span className="text-fight">*</span>
            </span>
            <input
              name={f.name}
              type={f.type}
              required
              className="mt-1.5 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition focus:border-gold"
            />
            {f.hint && <span className="mt-1 block text-[11px] text-muted">{f.hint}</span>}
          </label>
        ))}
      </div>

      <label className="mt-5 flex items-start gap-2.5 text-sm text-muted">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-gold" />
        <span>I agree to the ETFC Terms and Conditions and Privacy Policy.</span>
      </label>

      <button type="submit" className="btn-gold mt-6 w-full justify-center">
        Create Account
      </button>
    </form>
  );
}
