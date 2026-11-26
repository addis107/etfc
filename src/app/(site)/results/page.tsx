import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "ETFC Fight Results – Latest Ethiopian Fight Championship Results",
  description: "Official ETFC results by event, fighter and discipline.",
};

const STATS = [
  { v: "2", l: "Events" },
  { v: "18", l: "Bouts Completed" },
  { v: "4", l: "Disciplines" },
  { v: "9", l: "Finishes" },
  { v: "9", l: "Decisions" },
];

const EVENTS = [
  {
    code: "ETFC 002", name: "Adwa Fight Night", meta: "August 27 · 11 bouts · 5 finishes · 6 decisions",
    bouts: [
      { disc: "MMA", tag: "Main Event", w: "Jhonny", l: "Sedo (Kamil Negash)", method: "Submission", round: "Round 1" },
      { disc: "MMA", tag: "Bout 02", w: "Edris", l: "Boyika", method: "TKO", round: "Round 1" },
      { disc: "MMA", tag: "Bout 03", w: "Nikatehilina", l: "Robel", method: "TKO", round: "Round 2" },
      { disc: "MMA", tag: "Bout 04", w: "Titan", l: "Kaleab", method: "TKO", round: "Round 1" },
      { disc: "Muay Thai", tag: "Bout 05", w: "Rebik", l: "Sky", method: "KO", round: "Round 1" },
      { disc: "Boxing", tag: "Bout 06", w: "Abreham Alem", l: "Surafel", method: "Decision", round: "" },
    ],
  },
  {
    code: "ETFC 001", name: "Medin Grand Fight Night", meta: "Date to be confirmed · 7 bouts · 4 finishes · 3 decisions",
    bouts: [
      { disc: "MMA", tag: "Bout 01", w: "Jhonny", l: "Challenger", method: "Decision", round: "" },
      { disc: "Muay Thai", tag: "Bout 02", w: "Rebik Sani", l: "Challenger", method: "Decision", round: "" },
      { disc: "Muay Thai", tag: "Bout 03", w: "Edris", l: "Challenger", method: "TKO", round: "Round 2" },
      { disc: "Boxing", tag: "Bout 04", w: "Mesfin", l: "Challenger", method: "KO", round: "Round 1" },
    ],
  },
];

const FILTERS = ["All", "MMA", "Boxing", "Muay Thai", "Kickboxing"];

export default function ResultsPage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="Results"
        eyebrow="Results"
        title="Fight Results"
        subtitle="Official ETFC results by event, fighter and discipline."
      />

      {/* Stats */}
      <section className="border-b border-line bg-dark py-10">
        <div className="etfc-container grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.l} className="rounded-2xl border border-line bg-card p-5 text-center">
              <p className="display text-4xl text-gold">{s.v}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="etfc-container">
          {/* Filter bar */}
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-line p-1">
            {FILTERS.map((t, i) => (
              <button key={t} className={`shrink-0 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase ${i === 0 ? "bg-gold text-ink" : "text-muted"}`}>{t}</button>
            ))}
          </div>

          {EVENTS.map((ev) => (
            <div key={ev.code} className="mt-10">
              <p className="display text-sm text-gold">{ev.code}</p>
              <h2 className="display text-3xl uppercase text-white md:text-4xl">{ev.name}</h2>
              <p className="mt-1 text-xs text-muted">📅 {ev.meta}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ev.bouts.map((b, i) => (
                  <div key={i} className={`overflow-hidden rounded-xl border bg-card ${i === 0 ? "border-gold/60" : "border-line"}`}>
                    <div className="flex items-center justify-between border-b border-line px-3 py-2">
                      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-white"><span className="h-1.5 w-1.5 rounded-full bg-fight" />{b.disc}</span>
                      <span className={`text-[10px] font-bold uppercase ${b.tag === "Main Event" ? "text-gold" : "text-muted"}`}>{b.tag === "Main Event" ? "★ " : ""}{b.tag}</span>
                    </div>
                    <div className="space-y-2 p-3">
                      <div className="flex items-center gap-2 rounded-lg bg-ink/50 px-3 py-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded bg-gold text-[10px] font-extrabold text-ink">W</span>
                        <span className="text-sm font-bold text-white">{b.w}</span>
                      </div>
                      <div className="px-3 text-sm text-muted">{b.l}</div>
                    </div>
                    <div className="flex items-center justify-between border-t border-line px-3 py-2.5">
                      <div>
                        <p className="display text-xs uppercase text-white">{b.method}</p>
                        {b.round && <p className="text-[10px] text-muted">{b.round}</p>}
                      </div>
                      <span className="rounded-md bg-fight px-2 py-1 text-[10px] font-extrabold uppercase text-white">{b.round ? "Finish" : "Decision"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
