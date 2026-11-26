import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "About ETFC – Ethiopian Fight Championship",
  description:
    "Ethiopian Fighting Championship (ETFC) is Ethiopia's professional Mixed Martial Arts and combat sports promotion.",
};

const STATS = [
  { v: "2", l: "Events" },
  { v: "18", l: "Bouts" },
  { v: "4", l: "Disciplines" },
  { v: "9", l: "Finishes" },
];

const VALUES = [
  { t: "Excellence", d: "Maintaining professional standards in every event." },
  { t: "Discipline", d: "Promoting commitment, training, and respect." },
  { t: "Courage", d: "Celebrating fighters who overcome challenges." },
  { t: "Integrity", d: "Ensuring fairness, transparency, and sportsmanship." },
  { t: "National Pride", d: "Representing Ethiopia with passion and dignity." },
  { t: "Unity", d: "Bringing athletes, fans, and communities together." },
];

const DISCIPLINES = [
  { t: "MMA", img: "/etfc/disciplines/mma.webp", d: "The complete fight game – striking, wrestling and submissions inside the cage. ETFC's flagship discipline and home of our main events." },
  { t: "Boxing", img: "/etfc/disciplines/boxing.webp", d: "The sweet science. Footwork, timing and power punching from Ethiopia's sharpest boxers." },
  { t: "Muay Thai", img: "/etfc/disciplines/muaythai.webp", d: "The art of eight limbs – punches, kicks, knees and elbows. Explosive action every round." },
  { t: "Kickboxing", img: "/etfc/disciplines/kickboxing.webp", d: "Punches and kicks on the feet – fast, explosive striking under kickboxing rules." },
];

const TIMELINE = [
  { tag: "ETFC 001", name: "Medin Grand Fight Night", d: "ETFC's first event: seven bouts – one MMA, three Muay Thai and three Boxing." },
  { tag: "ETFC 002", name: "Adwa Fight Night", d: "Eleven bouts at the Adwa 00 Museum – four MMA, three Muay Thai (including a women's bout) and four Boxing, headlined by Sedo vs Jhonny." },
  { tag: "Next", name: "ETFC 003", d: "The next fight card is in preparation. Announcement pending." },
];

const IMPACT = [
  { t: "A Stage for Fighters", d: "Professionally organized fight nights give Ethiopian athletes a platform to compete, build records and be seen." },
  { t: "Fan Experiences", d: "International-standard event production brings fans closer to the action inside the cage." },
  { t: "Growing the Industry", d: "Partnerships with sponsors, venues and institutions help grow combat sports across Ethiopia." },
  { t: "Inspiring the Next Generation", d: "Every bout shows young Ethiopians what discipline and courage can achieve." },
];

const TEAM = [
  { name: "Getachew Melese", role: "Owner and CEO", img: "/etfc/team/getachew.webp" },
  { name: "Abdisa Mideksa", role: "Owner", img: null },
  { name: "Ashenafi Haile", role: "Owner and General Manager", img: "/etfc/team/ashenafi.webp" },
  { name: "Bisrat Abebe", role: "Operation and Brand Manager", img: "/etfc/team/bisrat.webp" },
];

const SPONSORS = ["Sweatbox", "Shega Events", "Youth Bureau", "Orbit", "Gofari", "Nexa Fitness Hub", "Aqua Rise"];

export default function AboutPage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="About Us"
        eyebrow="About Us"
        title="About ETFC"
        subtitle="Ethiopian Fighting Championship (ETFC) is Ethiopia's professional Mixed Martial Arts and combat sports promotion."
      />

      {/* Company Overview */}
      <section className="section">
        <div className="etfc-container grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="eyebrow">Company Overview</p>
            <h2 className="display mt-3 text-4xl uppercase text-white md:text-5xl">Ethiopian Fighting Championship</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">
              Ethiopian Fighting Championship (ETFC) is an Ethiopian combat sports promotion dedicated to developing, promoting, and showcasing talented fighters across Ethiopia.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Through professionally organized events, athlete development, and international-standard fight experiences, ETFC is building a platform where Ethiopian fighters can demonstrate their skills, compete at the highest level, and inspire the next generation.
            </p>
            <Link href="/history" className="btn-gold mt-8">Explore Event History
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
            {STATS.map((s) => (
              <div key={s.l} className="rounded-2xl border border-line bg-card p-6 text-center">
                <p className="display text-5xl text-gold">{s.v}</p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-muted">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section border-y border-line bg-dark">
        <div className="etfc-container max-w-3xl">
          <p className="eyebrow">Our Story</p>
          <h2 className="display mt-3 text-4xl uppercase text-white md:text-5xl">From the First Bell</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">
            ETFC was created to give Ethiopian fighters what they deserve: a professional stage. The championship brings MMA, Boxing and Muay Thai together on one card, run to professional standards.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            ETFC 001 – Medin Grand Fight Night opened the promotion with seven bouts across all three disciplines. ETFC 002 – Adwa Fight Night followed at the Adwa 00 Museum with eleven bouts, including a women's Muay Thai contest and a middleweight MMA main event.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="etfc-container">
          <p className="eyebrow">Our History</p>
          <h2 className="display mt-3 text-4xl uppercase text-white md:text-5xl">The ETFC Timeline</h2>
          <p className="mt-3 text-muted">Every event in ETFC history.</p>
          <div className="mt-10 space-y-4 border-l border-line pl-8">
            {TIMELINE.map((e) => (
              <div key={e.tag} className="relative rounded-2xl border border-line bg-card p-6">
                <span className="absolute -left-[41px] top-7 h-3 w-3 rounded-full border-2 border-ink bg-gold" />
                <p className="display text-sm tracking-widest text-gold">{e.tag}</p>
                <h3 className="display mt-1 text-2xl uppercase text-white">{e.name}</h3>
                <p className="mt-2 text-sm text-muted">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision / Mission / Values */}
      <section className="section border-y border-line bg-dark">
        <div className="etfc-container">
          <div className="text-center">
            <p className="eyebrow justify-center">What Drives Us</p>
            <h2 className="display mt-3 text-4xl uppercase text-white md:text-6xl">Vision, Mission &amp; Values</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { t: "Vision", d: "To become one of Africa's leading combat sports organizations, putting Ethiopian fighters on the international stage and making Ethiopia a recognized destination for professional MMA and combat sports." },
              { t: "Mission", d: "To develop Ethiopian combat sports by organizing professional fight events, discovering and supporting talented athletes, creating opportunities for fighters, and delivering world-class experiences to fans and partners." },
            ].map((b) => (
              <div key={b.t} className="rounded-2xl border border-line bg-card p-8">
                <h3 className="display text-2xl uppercase text-gold">{b.t}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{b.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.t} className="rounded-2xl border border-line bg-card p-5">
                <h4 className="display text-lg uppercase text-white">{v.t}</h4>
                <p className="mt-1 text-sm leading-snug text-muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section className="section">
        <div className="etfc-container">
          <p className="eyebrow">Our Disciplines</p>
          <h2 className="display mt-3 text-4xl uppercase text-white md:text-6xl">MMA · Boxing · Muay Thai</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINES.map((d) => (
              <div key={d.t} className="lift group relative h-80 overflow-hidden rounded-2xl border border-line">
                <Image src={d.img} alt={d.t} fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <h3 className="display text-2xl uppercase text-white">{d.t}</h3>
                  <p className="mt-2 text-[13px] leading-snug text-white/75">{d.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="section border-y border-line bg-dark">
        <div className="etfc-container">
          <p className="eyebrow">Our Impact</p>
          <h2 className="display mt-3 text-4xl uppercase text-white md:text-5xl">Growing Combat Sports in Ethiopia</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT.map((c) => (
              <div key={c.t} className="rounded-2xl border border-line bg-card p-6">
                <h3 className="display text-lg uppercase text-gold">{c.t}</h3>
                <p className="mt-2 text-sm leading-snug text-muted">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management */}
      <section className="section">
        <div className="etfc-container">
          <p className="eyebrow">Leadership</p>
          <h2 className="display mt-3 text-4xl uppercase text-white md:text-6xl">Our Management Team</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m) => (
              <div key={m.name} className="lift overflow-hidden rounded-2xl border border-line bg-card">
                <div className="relative h-64 overflow-hidden bg-card-2">
                  {m.img ? (
                    <Image src={m.img} alt={m.name} fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover object-top" />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="display text-6xl text-white/20">{m.name.split(" ").map((p) => p[0]).join("")}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="display text-xl uppercase text-white">{m.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-gold">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section border-t border-line bg-dark">
        <div className="etfc-container text-center">
          <p className="eyebrow justify-center">Partners &amp; Sponsors</p>
          <h2 className="display mt-3 text-4xl uppercase text-white md:text-5xl">The Partners in Our Corner</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">ETFC brings together athletes, fans, sponsors, and partners to grow the combat sports industry in Ethiopia.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {SPONSORS.map((s) => (
              <span key={s} className="display text-2xl uppercase tracking-wide text-white/40 transition hover:text-white md:text-3xl">{s}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
