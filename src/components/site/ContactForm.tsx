"use client";

import { useState } from "react";

const FIELDS = [
  { name: "name", label: "Full Name", required: true, type: "text" },
  { name: "email", label: "Email", required: true, type: "email" },
  { name: "phone", label: "Phone", required: false, type: "tel" },
  { name: "subject", label: "Subject", required: true, type: "text" },
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-success/40 bg-success/10 p-8 text-center">
        <p className="display text-2xl uppercase text-white">Message Sent</p>
        <p className="mt-2 text-sm text-muted">Thanks for reaching out — the ETFC team will get back to you.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-2xl border border-line bg-card p-6 md:p-8"
    >
      <h2 className="display text-2xl uppercase text-white">Send a Message</h2>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="mt-6 space-y-4">
        {FIELDS.map((f) => (
          <label key={f.name} className="block">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
              {f.label} {f.required && <span className="text-fight">*</span>}
            </span>
            <input
              name={f.name}
              type={f.type}
              required={f.required}
              className="mt-1.5 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition focus:border-gold"
            />
          </label>
        ))}
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
            Message <span className="text-fight">*</span>
          </span>
          <textarea
            name="message"
            required
            rows={5}
            className="mt-1.5 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition focus:border-gold"
          />
        </label>
      </div>

      <button type="submit" className="btn-gold mt-6 w-full justify-center">
        Send Message
      </button>
    </form>
  );
}
