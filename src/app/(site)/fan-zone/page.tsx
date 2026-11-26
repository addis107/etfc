import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Fan Zone · ETFC – Ethiopian Fight Championship",
  description: "Play Fight Night Fantasy, compare fighters and follow the ETFC power ratings. Free to play.",
};

const CARDS = [
  { t: "Fight Night Fantasy", d: "One game per fight night: build your team inside the octagon with your Birr budget and pick your main and co-main fighter.", href: "/predict", icon: "🥊" },
  { t: "Fighter vs Fighter", d: "Put any two ETFC fighters side by side: records, finishes, physical attributes – and share it.", href: "/athletes", icon: "⚔️" },
  { t: "Power Ratings", d: "The ETFC Power Rating of every fighter, from verified records and finishes across all fight nights.", href: "/leaderboard", icon: "📊" },
];

export default function FanZonePage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="Fan Zone"
        eyebrow="Play Along"
        title="Fan Zone"
        subtitle="Play Fight Night Fantasy, compare fighters and follow the ETFC power ratings. Free to play – virtual Birr and points only."
      />

      <section className="section">
        <div className="etfc-container grid gap-5 md:grid-cols-3">
          {CARDS.map((c) => (
            <Link key={c.t} href={c.href} className="lift group flex flex-col rounded-2xl border border-line bg-card p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-2xl">{c.icon}</div>
              <h2 className="display mt-5 text-2xl uppercase text-white">{c.t}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.d}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-gold">Open →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
