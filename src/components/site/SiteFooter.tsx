import Image from "next/image";
import Link from "next/link";

const QUICK = [
  "Home", "About Us", "History", "Athletes", "Schedule",
  "Results", "Fan Zone", "Contact Us", "Tickets", "Watch Live",
  "News", "Official information",
];
const LEGAL = [
  "Privacy Policy", "Terms and Conditions", "Refund Policy",
  "Shipping & Delivery", "Ticket Terms", "Athlete Registration Terms",
];
const CONTACT = [
  "Send us a message", "Exclusive membership", "Register as an athlete",
  "Announcements", "Play ETFC Fighters",
];

const SOCIAL = ["youtube", "tiktok", "instagram", "facebook"] as const;

export default function SiteFooter() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t-4 border-fight bg-ink">
      <div className="etfc-container grid gap-10 py-14 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-4">
          <Image
            src="/etfc/logo.png"
            alt="ETFC"
            width={800}
            height={279}
            className="h-9 w-auto"
          />
          <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            Ethiopian Fight Championship
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Ethiopia&apos;s professional combat sports promotion – developing,
            promoting and showcasing Ethiopian fighters in MMA, Boxing and Muay
            Thai.
          </p>
          <div className="mt-5 inline-flex rounded-full border border-line p-1">
            <button className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-ink">
              English
            </button>
            <button
              className="rounded-full px-4 py-1.5 text-xs font-bold text-muted"
              style={{ fontFamily: "var(--font-ethiopic)" }}
            >
              አማርኛ
            </button>
          </div>
        </div>

        {/* Quick links */}
        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-white">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {QUICK.map((l) => (
              <li key={l}>
                <Link href="#" className="text-sm text-muted transition hover:text-gold">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="md:col-span-2">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-white">
            Legal
          </h3>
          <ul className="space-y-2.5">
            {LEGAL.map((l) => (
              <li key={l}>
                <Link href="#" className="text-sm text-muted transition hover:text-gold">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-white">
            Contact
          </h3>
          <ul className="space-y-2.5">
            {CONTACT.map((l) => (
              <li key={l}>
                <Link href="#" className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-gold">
                  {l} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-2.5">
            {SOCIAL.map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-muted transition hover:border-gold hover:text-gold"
              >
                <SocialIcon name={s} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-fight">
        <div className="etfc-container flex flex-col items-center justify-between gap-1 py-3 text-[11px] font-semibold text-white/90 sm:flex-row">
          <span>© 2026 ETFC. All Rights Reserved.</span>
          <span className="tracking-widest">BUILT BY ULTRATECH</span>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "currentColor",
  };
  switch (name) {
    case "youtube":
      return (
        <svg {...common}>
          <path d="M23 12s0-3.3-.4-4.9a2.5 2.5 0 0 0-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.4a2.5 2.5 0 0 0-1.8 1.7C1 8.7 1 12 1 12s0 3.3.4 4.9a2.5 2.5 0 0 0 1.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.4a2.5 2.5 0 0 0 1.8-1.8C23 15.3 23 12 23 12zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M16 3c.3 2.2 1.6 3.6 3.8 3.8V9c-1.3 0-2.5-.4-3.8-1.1v5.9c0 3.4-2.6 5.7-5.7 5.2-2.3-.4-3.9-2.2-4-4.4a4.7 4.7 0 0 1 5.8-4.8v2.6c-.4-.1-.8-.2-1.3-.1-1 .1-1.8 1-1.8 2a2 2 0 0 0 4 .1V3H16z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M14 9h3V6h-3c-1.9 0-3 1.4-3 3.2V11H8v3h3v7h3v-7h3l.5-3H14V9.4c0-.3.3-.4.6-.4z" />
        </svg>
      );
  }
}
