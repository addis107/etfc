"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/predict", label: "Predict" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/fighters", label: "Fighters" },
];

export default function TopNav({
  user,
}: {
  user: { name: string; role: string } | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = [...links];
  if (user?.role === "ADMIN") nav.push({ href: "/admin", label: "Admin" });

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      {/* Utility bar — ETFC signature */}
      <div className="hidden border-b border-border/60 bg-black md:block">
        <div className="mx-auto flex h-9 w-full max-w-6xl items-center justify-between px-5 text-[11px]">
          <span className="font-semibold uppercase tracking-widest text-gold">
            ★ Exclusive Membership
          </span>
          <div className="flex items-center gap-4 text-muted">
            <span className="cursor-default">አማ / English</span>
            {!user && (
              <Link href="/signup" className="font-bold text-text hover:text-gold">
                Register
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red display text-lg font-bold text-white">
            E
          </div>
          <span className="display text-xl font-bold tracking-wide">
            ETFC <span className="hidden text-muted sm:inline">FAN ZONE</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-surface text-text"
                    : "text-muted hover:text-text"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {user ? (
            <Link
              href="/account"
              className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold md:flex"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red text-xs font-bold text-white">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
              {user.name.split(" ")[0]}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-text md:block"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="hidden rounded-lg bg-gold px-4 py-2 text-sm font-bold text-black md:block"
              >
                Join free
              </Link>
            </>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border md:hidden"
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M3 12h18" />
                  <path d="M3 6h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav className="border-t border-border bg-surface px-5 py-3 md:hidden">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-semibold text-muted"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 border-t border-border pt-3">
            {user ? (
              <Link
                href="/account"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-base font-semibold"
              >
                My account
              </Link>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg border border-border py-2.5 text-center text-sm font-semibold"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg bg-red py-2.5 text-center text-sm font-bold text-white"
                >
                  Join free
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
