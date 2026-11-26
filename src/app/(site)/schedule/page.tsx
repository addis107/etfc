import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "ETFC Upcoming Events – Fight Night Schedule",
  description: "Upcoming, live and completed ETFC fight nights.",
};

const UPCOMING = {
  code: "ETFC 003", name: "Grand Fight Night", status: "Upcoming",
  when: "Sat, Jan 2, 2027 · 6:00 PM", venue: "Arada Park Piasa", bouts: "9 bouts",
  main: "Jhonny vs Adagn",
};

const COMPLETED = [
  { code: "ETFC 002", name: "Adwa Fight Night", when: "August 27", venue: "Adwa 00 Museum", bouts: "11 bouts", main: "Sedo vs Jhonny" },
  { code: "ETFC 001", name: "Medin Grand Fight Night", when: "Date to be confirmed", venue: "Venue TBA", bouts: "7 bouts", main: "—" },
];

export default function SchedulePage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="Schedule"
        eyebrow="Schedule"
        title="Fight Schedule"
        subtitle="Upcoming, live and completed ETFC fight nights."
      />

      {/* Upcoming */}
      <section className="section">
        <div className="etfc-container">
          <p className="eyebrow">Upcoming Events</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-gold/50 bg-card">
            <div className="h-1 bg-gradient-to-r from-gold via-fight to-gold" />
            <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="display text-sm tracking-widest text-gold">{UPCOMING.code}</span>
                  <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-success">{UPCOMING.status}</span>
                </div>
                <h2 className="display mt-1 text-3xl uppercase text-white md:text-5xl">{UPCOMING.name}</h2>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                  <span>🗓️ {UPCOMING.when}</span>
                  <span>📍 {UPCOMING.venue}</span>
                  <span>🥊 {UPCOMING.bouts}</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-white">Main event: <span className="text-gold">{UPCOMING.main}</span></p>
              </div>
              <div className="flex items-center gap-3 self-center">
                <Link href="/tickets" className="btn-gold">Tickets</Link>
                <Link href="/schedule" className="btn-outline">Details</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Completed */}
      <section className="section border-t border-line bg-dark">
        <div className="etfc-container">
          <p className="eyebrow">Completed Events</p>
          <div className="mt-6 space-y-4">
            {COMPLETED.map((e) => (
              <div key={e.code} className="grid gap-4 rounded-2xl border border-line bg-card p-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="display text-sm tracking-widest text-gold">{e.code}</span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[10px] font-bold uppercase text-muted">Completed</span>
                  </div>
                  <h3 className="display mt-1 text-2xl uppercase text-white md:text-3xl">{e.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                    <span>🗓️ {e.when}</span>
                    <span>📍 {e.venue}</span>
                    <span>🥊 {e.bouts}</span>
                    <span>Main: {e.main}</span>
                  </div>
                </div>
                <Link href="/results" className="btn-outline justify-self-start md:justify-self-end">Results</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
