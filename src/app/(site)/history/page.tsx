import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "ETFC Past Events – Fight Night History",
  description: "Every ETFC event – posters, fight cards, results, photos and highlights.",
};

const EVENTS = [
  {
    code: "ETFC 002", name: "Adwa Fight Night", status: "Completed",
    date: "August 27", fights: "11", venue: "Adwa 00 Museum", main: "Sedo vs Jhonny",
    d: "ETFC 002 – Adwa Fight Night took place at the Adwa 00 Museum with eleven bouts across MMA, Muay Thai and Boxing, headlined by a middleweight MMA main event between Sedo and Jhonny.",
    cta: "Explore Event",
  },
  {
    code: "ETFC 001", name: "Medin Grand Fight Night", status: "Completed",
    date: "Date to be confirmed", fights: "7", venue: "To be confirmed", main: "—",
    d: "ETFC's first event: seven bouts – one MMA, three Muay Thai and three Boxing – that opened the promotion across all disciplines.",
    cta: "Explore Event",
  },
];

export default function HistoryPage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="History"
        eyebrow="History"
        title="Fight Night History"
        subtitle="Every ETFC event – posters, fight cards, results, photos and highlights."
      />

      <section className="section">
        <div className="etfc-container space-y-6">
          {EVENTS.map((e) => (
            <div key={e.code} className="overflow-hidden rounded-2xl border border-line bg-card">
              <div className="h-1 bg-gradient-to-r from-fight via-gold to-fight" />
              <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="display text-sm tracking-widest text-gold">{e.code}</span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[10px] font-bold uppercase text-muted">{e.status}</span>
                  </div>
                  <h2 className="display mt-1 text-3xl uppercase text-white md:text-4xl">{e.name}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{e.d}</p>
                  <Link href="/results" className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-gold">
                    {e.cta} →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 self-start md:border-l md:border-line md:pl-8">
                  {[["Date", e.date], ["Fights", e.fights], ["Venue", e.venue], ["Main Event", e.main]].map(([l, v]) => (
                    <div key={l}>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{l}</p>
                      <p className="mt-1 text-sm font-semibold text-white">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
