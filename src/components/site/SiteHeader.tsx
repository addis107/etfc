"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "HISTORY", href: "/history" },
  { label: "ATHLETES", href: "/athletes" },
  { label: "SCHEDULE", href: "/schedule" },
  { label: "RESULTS", href: "/results" },
  { label: "FAN ZONE", href: "/fan-zone" },
  { label: "CONTACT US", href: "/contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ===== Announcement bar ===== */}
      {bannerOpen && (
        <div className="relative z-[51] bg-gradient-to-r from-fight via-[#a30008] to-fight text-white">
          <div className="etfc-container flex min-h-[49px] items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[12px] md:text-[13px]">
            <span className="hidden sm:inline">🎟️</span>
            <span className="font-extrabold uppercase tracking-wide">
              Exclusive Membership
            </span>
            <span className="hidden text-white/85 sm:inline">
              Live face-off access, free fight-night items &amp; gym membership.
            </span>
            <Link
              href="/register"
              className="rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-ink"
            >
              Join Here
            </Link>
          </div>
          <button
            aria-label="Dismiss"
            onClick={() => setBannerOpen(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* ===== Main header ===== */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-line bg-ink/90"
            : "border-white/5 bg-ink/10"
        }`}
      >
        <div className="etfc-container flex h-[72px] items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center" onClick={() => setMenuOpen(false)}>
            <Image
              src="/etfc/logo.png"
              alt="ETFC"
              width={800}
              height={279}
              priority
              className="h-7 w-auto md:h-8"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-[12px] font-bold uppercase tracking-wide transition-colors ${
                  i === 0 ? "text-gold" : "text-white/85 hover:text-gold"
                }`}
              >
                {item.label}
                {i === 0 && (
                  <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-gold" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button className="hidden items-center gap-1.5 text-[12px] font-bold text-white/85 hover:text-gold sm:flex">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
              </svg>
              <span style={{ fontFamily: "var(--font-ethiopic)" }}>አማ</span>
            </button>
            <Link
              href="/register"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-wide text-ink transition hover:brightness-110 sm:inline-flex"
            >
              Register
            </Link>
            {/* Mobile menu toggle */}
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M3 6h18M3 12h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <nav className="border-t border-line bg-ink px-5 py-4 lg:hidden">
            {NAV.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-2 py-3 text-sm font-bold uppercase tracking-wide ${
                  i === 0 ? "text-gold" : "text-white/85"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="mt-2 block rounded-full bg-gold px-5 py-3 text-center text-sm font-extrabold uppercase tracking-wide text-ink"
            >
              Register
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
