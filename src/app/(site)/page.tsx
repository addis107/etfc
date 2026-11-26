import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/site/Hero";
import FightCountdown from "@/components/site/FightCountdown";

/* ----------------------------- data ----------------------------- */

const CORE_VALUES = [
  { t: "Excellence", d: "Maintaining professional standards in every event." },
  { t: "Discipline", d: "Promoting commitment, training, and respect." },
  { t: "Courage", d: "Celebrating fighters who overcome challenges." },
  { t: "Integrity", d: "Ensuring fairness, transparency, and sportsmanship." },
  { t: "National Pride", d: "Representing Ethiopia with passion and dignity." },
  { t: "Unity", d: "Bringing athletes, fans, and communities together." },
];

const DISCIPLINES = [
  { n: "01", t: "MMA", img: "/etfc/disciplines/mma.webp", d: "The complete fight game – striking, wrestling and submissions inside the cage. ETFC's flagship discipline and home of our main events." },
  { n: "02", t: "Boxing", img: "/etfc/disciplines/boxing.webp", d: "The sweet science. Footwork, timing and power punching from Ethiopia's sharpest boxers." },
  { n: "03", t: "Muay Thai", img: "/etfc/disciplines/muaythai.webp", d: "The art of eight limbs – punches, kicks, knees and elbows. Explosive action every round." },
  { n: "04", t: "Kickboxing", img: "/etfc/disciplines/kickboxing.webp", d: "Punches and kicks on the feet – fast, explosive striking under kickboxing rules." },
];

const REELS = [
  { date: "Nov 8", title: "Working in the Gym", img: "/etfc/disciplines/boxing.webp" },
  { date: "Nov 7", title: "Face-Off", img: "/etfc/slides/hero-1.webp" },
  { date: "Nov 6", title: "That knockout had the whole arena on its feet", img: "/etfc/disciplines/muaythai.webp" },
  { date: "Nov 4", title: "Walkout Cam", img: "/etfc/slides/hero-2.webp" },
  { date: "Nov 3", title: "Team champion", img: "/etfc/disciplines/mma.webp" },
  { date: "Oct 30", title: "POV: Holding Pads", img: "/etfc/disciplines/kickboxing.webp" },
];

const FIGHTERS = [
  { name: "Jhonny", img: "/etfc/fighters/jhonny.png", w: 2, l: 0, d: 0 },
  { name: "Rebik Sani", img: "/etfc/fighters/rebik.webp", w: 2, l: 0, d: 0 },
  { name: "Mesfin Biru", img: "/etfc/fighters/mesfin.png", w: 2, l: 0, d: 0 },
  { name: "Sedo (Kamil Negash)", img: "/etfc/fighters/sedo.png", w: 0, l: 1, d: 0 },
];

const ALSO_CARD = [
  { disc: "Boxing", a: "Abreham Alem", b: "Fikremariam Desalegn", kg: "170 KG" },
  { disc: "MMA", a: "Edris", b: "Ali Mohammed", kg: "180 KG" },
  { disc: "MMA", a: "Titan", b: "Warsame Ibrahim", kg: "180 KG" },
  { disc: "Boxing", a: "Fitiwi", b: "Desalegn", kg: "170 KG" },
  { disc: "MMA", a: "Robel", b: "Geze Fats Man", kg: "180 KG" },
  { disc: "Boxing", a: "Esubalew", b: "Biniyam", kg: "48 KG" },
  { disc: "Boxing", a: "Mesfin Biru", b: "Abubeker Sefan", kg: "69 KG" },
];

const WATCH = ["Reels", "Event Highlights", "Full Fights", "Fighter Interviews", "Behind the Scenes"];

const TEAM = [
  { name: "Getachew Melese", role: "Owner and CEO", img: "/etfc/team/getachew.webp" },
  { name: "Abdisa Mideksa", role: "General Manager", img: null },
  { name: "Ashenafi Haile", role: "Head of Operations", img: "/etfc/team/ashenafi.webp" },
  { name: "Bisrat Abebe", role: "Marketing Lead", img: "/etfc/team/bisrat.webp" },
];

const SPONSORS = ["Sweatbox", "Shega Events", "Youth Bureau", "Orbit", "Gofari", "Nexa Fitness Hub", "Aqua Rise"];

const COMMUNITY = [
  { p: "YouTube", handle: "@etfc-official", d: "Full fights, highlights and fighter interviews.", cta: "Follow", tint: "from-[#c8000a]/25" },
  { p: "TikTok", handle: "@et.fighting.championship", d: "Knockouts, walkouts and behind-the-scenes clips.", cta: "Follow", tint: "from-white/10" },
  { p: "Instagram", handle: "@etfc_figting_promo", d: "Fight posters, photos and announcements.", cta: "Follow", tint: "from-[#ffb800]/15" },
  { p: "Facebook", handle: "Coming soon.", d: "", cta: "Coming Soon", tint: "from-[#38bdf8]/15" },
];

const RESULTS = [
  {
    code: "ETFC 002",
    name: "Adwa Fight Night",
    meta: "August 27 · 11 bouts · 5 finishes · 6 decisions",
    bouts: [
      { disc: "MMA", tag: "Main Event", w: "Jhonny", l: "Sedo (Kamil Negash)", method: "Submission", round: "Round 1" },
      { disc: "MMA", tag: "Bout 02", w: "Edris", l: "Boyika", method: "TKO", round: "Round 1" },
      { disc: "MMA", tag: "Bout 03", w: "Nikatehilina", l: "Robel", method: "TKO", round: "Round 2" },
      { disc: "MMA", tag: "Bout 04", w: "Titan", l: "Kaleab", method: "TKO", round: "Round 1" },
      { disc: "Muay Thai", tag: "Bout 05", w: "Rebik", l: "Sky", method: "KO", round: "Round 1" },
    ],
  },
  {
    code: "ETFC 001",
    name: "Medin Grand Fight Night",
    meta: "Date to be confirmed · 7 bouts · 4 finishes · 3 decisions",
    bouts: [
      { disc: "MMA", tag: "Bout 01", w: "Jhonny", l: "—", method: "Decision", round: "" },
      { disc: "Muay Thai", tag: "Bout 02", w: "Rebik Sani", l: "—", method: "Decision", round: "" },
      { disc: "Muay Thai", tag: "Bout 03", w: "Edris", l: "—", method: "TKO", round: "Round 2" },
      { disc: "Muay Thai", tag: "Bout 04", w: "Habtamu", l: "—", method: "Decision", round: "" },
      { disc: "Boxing", tag: "Bout 05", w: "Mesfin", l: "—", method: "KO", round: "Round 1" },
    ],
  },
];

/* ----------------------------- page ----------------------------- */

export default function Home() {
  return (
    <>
      <main id="main" className="bg-ink">
        <h1 className="sr-only">
          Ethiopian Fight Championship (ETFC) – Official Website
        </h1>

        <Hero />

        {/* ===== Marquee ===== */}
        <div className="marquee relative z-20 border-y-2 border-ink bg-gold text-ink">
          <div className="marquee__track py-3.5">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="flex items-center gap-10">
                {["ETFC", "Ethiopian Fighting Championship", "Inside the Octagon", "Built in Ethiopia"].map((w) => (
                  <span key={w} className="flex items-center gap-10">
                    <span className="display text-xl uppercase tracking-wide">{w}</span>
                    <span className="text-lg">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ===== Upcoming Fight Card ===== */}
        <section className="border-b border-line bg-[#0d0d0d] py-6 md:py-8">
          <div className="etfc-container">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="eyebrow">Upcoming Fight Card</span>
                <span className="display text-lg uppercase text-white">ETFC 003 – Grand Fight Night</span>
                <span className="text-xs text-muted">· Jan 2, 2027 · Arada Park Piasa</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-1 rounded-full border border-line p-1 sm:flex">
                  {["All", "MMA", "Boxing"].map((t, i) => (
                    <button key={t} className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${i === 0 ? "bg-gold text-ink" : "text-muted"}`}>{t}</button>
                  ))}
                </div>
                <Link href="/tickets" className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-4 py-1.5 text-[11px] font-extrabold uppercase text-gold">
                  🎟️ Get Tickets
                </Link>
              </div>
            </div>

            <div className="no-scrollbar mt-5 flex gap-4 overflow-x-auto pb-1">
              <MiniMatch disc="MMA (Men)" tag="Main Event" gold a={{ name: "Jhonny", img: "/etfc/fighters/jhonny.png" }} b={{ name: "Adagn", img: "/etfc/fighters/adagn.png" }} note="5 rounds" />
              <MiniMatch disc="MMA (Men)" tag="Co-Main Event" a={{ name: "Sedo (Kamil Negash)", img: "/etfc/fighters/sedo.png" }} b={{ name: "Nikatehilina", img: "/etfc/fighters/nikatehilina.png" }} note="5 rounds" />
              <MiniMatch disc="Boxing" tag="69 KG" a={{ name: "Mesfin Biru", img: "/etfc/fighters/mesfin.png" }} b={{ name: "Abubeker Sefan", img: null }} note="Scheduled" />
              <MiniMatch disc="Boxing (Men)" tag="170 KG" a={{ name: "Abreham Alem", img: "/etfc/fighters/abreham.png" }} b={{ name: "Fikremariam Desalegn", img: null }} note="5 rounds" />
              <MiniMatch disc="MMA (Men)" tag="180 KG" a={{ name: "Edris", img: "/etfc/fighters/edris.png" }} b={{ name: "Ali Mohammed", img: null }} note="5 rounds" />
            </div>
          </div>
        </section>

        {/* ===== Stories ===== */}
        <section id="stories" className="border-b border-line py-8">
          <div className="etfc-container">
            <p className="eyebrow">Latest from ETFC</p>
            <h2 className="display mt-1 text-3xl uppercase text-white">Stories</h2>
            <div className="no-scrollbar mt-5 flex gap-5 overflow-x-auto">
              {[
                { label: "Fight Week", img: "/etfc/stories/story-1.webp" },
                { label: "Jhonny", img: "/etfc/fighters/jhonny.png" },
                { label: "Walkout", img: "/etfc/slides/hero-1.webp" },
                { label: "Rebik", img: "/etfc/fighters/rebik.webp" },
                { label: "Face-Off", img: "/etfc/slides/hero-2.webp" },
              ].map((s) => (
                <div key={s.label} className="flex w-16 shrink-0 flex-col items-center gap-2">
                  <div className="rounded-full bg-gradient-to-tr from-gold to-fight p-[2px]">
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-ink">
                      <Image src={s.img} alt={s.label} fill sizes="56px" className="object-cover" />
                    </div>
                  </div>
                  <span className="truncate text-center text-[10px] text-muted">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== About / The Company ===== */}
        <section className="section relative overflow-hidden">
          <span className="display pointer-events-none absolute -right-6 top-6 select-none text-[22vw] leading-none text-white/[0.03]">ETFC</span>
          <div className="etfc-container grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="eyebrow">The Company</p>
              <h2 className="display mt-4 text-5xl uppercase leading-[0.95] text-white md:text-6xl lg:text-7xl">
                Built in Ethiopia.<br />Settled in the Cage.
              </h2>
              <div className="mt-8 h-[2px] w-16 bg-fight" />
              <div className="mt-6 flex items-end gap-3">
                <span className="display text-6xl text-gold md:text-7xl">18</span>
                <span className="mb-2 text-[11px] font-bold uppercase leading-tight tracking-widest text-muted">Bouts<br />Completed</span>
              </div>
            </div>
            <div className="md:border-l md:border-line md:pl-16">
              <p className="text-[15px] leading-relaxed text-muted">
                Ethiopian Fighting Championship (ETFC) is an Ethiopian combat sports promotion dedicated to developing, promoting, and showcasing talented fighters across Ethiopia. Through professionally organized events, athlete development, and international-standard fight experiences, ETFC is building a platform where Ethiopian fighters can demonstrate their skills, compete at the highest level, and inspire the next generation.
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                ETFC brings together athletes, fans, sponsors, and partners to grow the combat sports industry in Ethiopia.
              </p>
              <Link href="/about" className="btn-gold mt-8">About Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ===== Vision / Mission / Core Values ===== */}
        <section className="section border-y border-line bg-dark">
          <div className="etfc-container">
            <div className="text-center">
              <p className="eyebrow justify-center">Who We Are</p>
              <h2 className="display mt-3 text-4xl uppercase text-white md:text-6xl">Vision, Mission &amp; Core Values</h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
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

            <div className="mt-12 text-center">
              <h3 className="display text-2xl uppercase text-white">Core Values</h3>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_VALUES.map((v) => (
                <div key={v.t} className="flex gap-4 rounded-2xl border border-line bg-card p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold text-ink" style={{ clipPath: "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 20l-5 2.9 1.2-5.6L4 13.4l5.6-.6z" /></svg>
                  </div>
                  <div>
                    <h4 className="display text-lg uppercase text-white">{v.t}</h4>
                    <p className="mt-1 text-sm leading-snug text-muted">{v.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Disciplines ===== */}
        <section className="section overflow-hidden">
          <div className="etfc-container">
            <p className="eyebrow">Our Fighting Disciplines</p>
            <h2 className="display mt-3 text-5xl uppercase text-white md:text-7xl">Four Ways to Win</h2>
            <p className="mt-3 text-muted">MMA, Boxing, Muay Thai and Kickboxing – all under one championship.</p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DISCIPLINES.map((d) => (
                <div key={d.t} className="lift group relative h-[420px] overflow-hidden rounded-2xl border border-line">
                  <Image src={d.img} alt={d.t} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <span className="display text-5xl text-white/25">{d.n}</span>
                    <h3 className="display mt-1 text-3xl uppercase text-white">{d.t}</h3>
                    <p className="mt-2 text-[13px] leading-snug text-white/75">{d.d}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-gold">
                      Explore
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Reels ===== */}
        <section id="reels" className="border-y border-line bg-dark py-14 md:py-20">
          <div className="etfc-container">
            <div className="flex items-end justify-between">
              <div>
                <p className="eyebrow">Video Reels</p>
                <h2 className="display mt-2 text-5xl uppercase text-white md:text-6xl">Reels</h2>
              </div>
              <Link href="/reels" className="hidden items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-gold sm:inline-flex">All Videos →</Link>
            </div>
            <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-2">
              {REELS.map((r) => (
                <div key={r.title} className="group relative aspect-[9/16] w-[200px] shrink-0 overflow-hidden rounded-2xl border border-line">
                  <Image src={r.img} alt="" fill sizes="200px" className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
                  <span className="absolute left-3 top-3 rounded-md bg-ink/70 px-2 py-0.5 text-[10px] font-bold text-white">{r.date}</span>
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 backdrop-blur">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <p className="absolute inset-x-0 bottom-0 p-3 text-[13px] font-bold leading-tight text-white">{r.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Results ===== */}
        <section className="section relative overflow-hidden border-y border-line bg-dark">
          <div className="etfc-container">
            <p className="eyebrow">Fight Night History</p>
            <h2 className="display mt-2 text-5xl uppercase text-white md:text-7xl">Results</h2>
            <p className="mt-3 max-w-xl text-muted">Every bout, every finish, every decision from ETFC fight nights.</p>

            <div className="no-scrollbar mt-6 flex gap-1 overflow-x-auto rounded-full border border-line p-1">
              {["All", "MMA", "Boxing", "Muay Thai", "Kickboxing"].map((t, i) => (
                <button key={t} className={`shrink-0 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase ${i === 0 ? "bg-gold text-ink" : "text-muted"}`}>{t}</button>
              ))}
            </div>

            {RESULTS.map((ev) => (
              <div key={ev.code} className="mt-10">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="display text-sm text-gold">{ev.code}</p>
                    <h3 className="display text-3xl uppercase text-white md:text-4xl">{ev.name}</h3>
                    <p className="mt-1 text-xs text-muted">📅 {ev.meta}</p>
                  </div>
                </div>
                <div className="no-scrollbar mt-5 flex gap-4 overflow-x-auto pb-2">
                  {ev.bouts.map((b, i) => (
                    <div key={i} className={`w-[230px] shrink-0 overflow-hidden rounded-xl border bg-card ${i === 0 ? "border-gold/60" : "border-line"}`}>
                      <div className="flex items-center justify-between border-b border-line px-3 py-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-white"><span className="h-1.5 w-1.5 rounded-full bg-fight" />{b.disc}</span>
                        <span className={`text-[10px] font-bold uppercase ${b.tag === "Main Event" ? "text-gold" : "text-muted"}`}>{b.tag === "Main Event" ? "★ " : ""}{b.tag}</span>
                      </div>
                      <div className="space-y-2 p-3">
                        <div className="flex items-center gap-2 rounded-lg bg-ink/50 px-3 py-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded bg-gold text-[10px] font-extrabold text-ink">W</span>
                          <span className="text-sm font-bold text-white">{b.w}</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 text-sm text-muted">{b.l}</div>
                      </div>
                      <div className="flex items-center justify-between border-t border-line px-3 py-2.5">
                        <div>
                          <p className="display text-xs uppercase text-white">{b.method}</p>
                          {b.round && <p className="text-[10px] text-muted">{b.round}</p>}
                        </div>
                        <span className="rounded-md bg-fight px-2 py-1 text-[10px] font-extrabold uppercase text-white">Finish</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Fan Zone / Fantasy ===== */}
        <section className="section relative overflow-hidden">
          <div className="etfc-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Fan Zone</p>
                <h2 className="display mt-2 text-5xl uppercase text-white md:text-7xl">Fight Night Fantasy</h2>
                <p className="mt-3 max-w-xl text-muted">Every fight night is a new game. Build your team inside the octagon, pick your main fighter – and see your name here.</p>
              </div>
              <Link href="/fan-zone" className="btn-outline">All Rankings</Link>
            </div>

            <div className="mt-8 max-w-2xl overflow-hidden rounded-2xl border border-line bg-card">
              <div className="h-1 bg-gradient-to-r from-gold via-fight to-gold" />
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/15 px-3 py-1 text-[11px] font-bold uppercase text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />Open Now
                  </span>
                  <span className="text-xs text-muted">Locks in <FightCountdown variant="inline" /></span>
                </div>
                <h3 className="display mt-4 text-2xl uppercase text-white">ETFC 003 – Grand Fight Night</h3>
                <p className="mt-1 text-sm text-muted">1,500,000 Br budget · 1 player</p>

                <div className="mt-6 space-y-5 border-l border-line pl-6">
                  {[
                    { n: "01", t: "Build your team", d: "Buy fighters with your virtual Birr – stars cost more." },
                    { n: "02", t: "Pick your main fighter", d: "Main fighter: +30 bonus for a KO win, +20 for a submission. Co-main fighter: +10." },
                    { n: "03", t: "70% of the card", d: "Pick one fighter from 70% of the bouts." },
                  ].map((s) => (
                    <div key={s.n} className="relative">
                      <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[10px] font-extrabold text-ink">{s.n}</span>
                      <h4 className="font-extrabold text-white">{s.t}</h4>
                      <p className="mt-0.5 text-sm text-muted">{s.d}</p>
                    </div>
                  ))}
                </div>

                <Link href="/predict" className="btn-gold mt-7">Play Now
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Fighters ===== */}
        <section className="section overflow-hidden">
          <div className="etfc-container">
            <p className="eyebrow">Meet Our Athletes</p>
            <h2 className="display mt-2 text-5xl uppercase text-white md:text-7xl">The Fighters</h2>
            <p className="mt-3 text-muted">The athletes building Ethiopian combat sports from the ground up.</p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FIGHTERS.map((f) => (
                <div key={f.name} className="lift overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="relative h-72 overflow-hidden bg-gradient-to-b from-card-2 to-ink">
                    <Image src={f.img} alt={f.name} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <p className="display text-3xl text-white">{f.w}-{f.l}-{f.d}</p>
                      <p className="text-[10px] font-bold tracking-widest text-gold">W – L – D</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="display text-xl uppercase text-white">{f.name}</h3>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      {[["Wins", f.w], ["Losses", f.l], ["Draws", f.d]].map(([l, v]) => (
                        <div key={l} className="rounded-lg border border-line bg-ink/50 py-2">
                          <p className="display text-xl text-gold">{v}</p>
                          <p className="text-[9px] uppercase tracking-wider text-muted">{l}</p>
                        </div>
                      ))}
                    </div>
                    <Link href="/athletes" className="mt-4 flex items-center justify-center gap-1.5 rounded-full border border-line py-2.5 text-[11px] font-extrabold uppercase tracking-widest text-white transition hover:border-gold hover:text-gold">
                      View Profile →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/athletes" className="btn-gold">All Athletes
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
              <Link href="/athlete-registration" className="btn-outline">🥊 Register as an Athlete</Link>
            </div>
          </div>
        </section>

        {/* ===== Next Fight Night ===== */}
        <section className="section relative overflow-hidden border-y border-line">
          <span className="display pointer-events-none absolute inset-x-0 top-1/3 select-none text-center text-[28vw] leading-none text-white/[0.025]">FIGHT</span>
          <div className="etfc-container relative">
            <p className="eyebrow">Fight Night</p>
            <h2 className="display mt-2 text-5xl uppercase text-white md:text-7xl">Next Fight Night</h2>

            <div className="mt-8 text-center">
              <p className="display text-sm tracking-widest text-gold">ETFC 003</p>
              <p className="display mt-1 text-4xl uppercase text-white md:text-6xl">Grand Fight Night</p>
              <p className="mt-2 text-sm text-muted">Get ready for an action-packed combat sports event</p>
              <div className="mt-7 flex justify-center">
                <FightCountdown />
              </div>
              <p className="mt-4 text-xs text-muted">Counting down to 6:00 PM, Addis Ababa time (GMT+3)</p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-white/85">
                <span className="rounded-full border border-line px-3 py-1.5">🗓️ Sat, Jan 2, 2027 · 6:00 PM</span>
                <span className="rounded-full border border-line px-3 py-1.5">📍 Arada Park Piasa, Addis Ababa</span>
                <span className="rounded-full border border-line px-3 py-1.5">🥊 9 bouts</span>
              </div>
            </div>

            {/* Main event */}
            <div className="hatch mt-10 overflow-hidden rounded-2xl border border-line bg-card/60 p-6 md:p-10">
              <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.3em] text-gold">Main Event · 180 KG · MMA</p>
              <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-8">
                <BigCorner name="Jhonny" record="2-0-0" img="/etfc/fighters/jhonny.png" />
                <span className="display text-4xl text-fight md:text-6xl">VS</span>
                <BigCorner name="Adagn" record="" img="/etfc/fighters/adagn.png" flip />
              </div>
              <p className="mt-6 text-center text-xs font-bold uppercase tracking-widest text-muted">5 Rounds</p>
            </div>

            {/* Co-main */}
            <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl border border-line bg-card/40 p-5 sm:flex-row sm:justify-between">
              <span className="rounded-full bg-fight px-3 py-1 text-[10px] font-extrabold uppercase text-white">Co-Main Event</span>
              <div className="flex items-center gap-6 text-center">
                <div><p className="display text-xl uppercase text-white">Sedo (Kamil Negash)</p><p className="text-[11px] text-gold">0-1-0</p></div>
                <span className="display text-2xl text-fight">VS</span>
                <div><p className="display text-xl uppercase text-white">Nikatehilina</p><p className="text-[11px] text-gold">1-1-0</p></div>
              </div>
              <span className="text-[11px] uppercase text-muted">MMA · 180 KG</span>
            </div>

            {/* Also on the card */}
            <p className="mt-10 text-center text-[11px] font-extrabold uppercase tracking-[0.3em] text-muted">Also on the Card</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ALSO_CARD.map((c, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-line bg-card px-4 py-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-gold">{c.disc}</span>
                    <p className="mt-0.5 text-sm font-bold text-white">{c.a} <span className="text-fight">vs</span> {c.b}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-muted">{c.kg}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/tickets" className="btn-gold">Buy Tickets</Link>
              <Link href="/schedule" className="btn-outline">Event Details</Link>
            </div>
          </div>
        </section>

        {/* ===== Watch ETFC ===== */}
        <section className="section relative isolate">
          <div className="etfc-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Watch ETFC</p>
                <h2 className="display mt-2 text-4xl uppercase leading-[0.95] text-white md:text-6xl">Highlights, Full Fights &amp;<br />Interviews</h2>
                <p className="mt-3 text-muted">Relive every moment on the official ETFC YouTube channel.</p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-fight px-5 py-3 text-[12px] font-extrabold uppercase tracking-wide text-white transition hover:brightness-110">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
                Visit Our Channel
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WATCH.map((w, i) => (
                <div key={w} className={`lift rounded-2xl border bg-card p-6 ${i === 1 ? "border-gold/50" : "border-line"}`}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-fight">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <h3 className="display mt-4 text-xl uppercase text-white">{w}</h3>
                  <p className="mt-2 text-[13px] text-muted">Watch on the official ETFC YouTube channel →</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Partners ===== */}
        <section id="partners" className="border-y border-line bg-dark py-14">
          <div className="etfc-container text-center">
            <p className="eyebrow justify-center">Sponsors &amp; Partners</p>
            <h2 className="display mt-2 text-4xl uppercase text-white md:text-5xl">Powered by Our Partners</h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {SPONSORS.map((s) => (
                <span key={s} className="display text-2xl uppercase tracking-wide text-white/40 transition hover:text-white md:text-3xl">{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Management ===== */}
        <section className="section">
          <div className="etfc-container">
            <p className="eyebrow">Management</p>
            <h2 className="display mt-2 text-4xl uppercase text-white md:text-6xl">The Team Behind ETFC</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((m) => (
                <div key={m.name} className="lift overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="relative h-64 overflow-hidden bg-card-2">
                    {m.img ? (
                      <Image src={m.img} alt={m.name} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover object-top" />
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

        {/* ===== Community ===== */}
        <section className="section">
          <div className="etfc-container">
            <p className="eyebrow">Follow the Fight</p>
            <h2 className="display mt-2 text-4xl uppercase text-white md:text-6xl">Join the ETFC Community</h2>
            <p className="mt-3 text-muted">Fight posters, knockouts and behind-the-scenes – follow ETFC everywhere.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COMMUNITY.map((c) => (
                <div key={c.p} className={`flex flex-col rounded-2xl border border-line bg-gradient-to-b ${c.tint} to-card p-6`}>
                  <h3 className="display text-2xl uppercase text-white">{c.p}</h3>
                  <p className="mt-2 text-sm font-semibold text-gold">{c.handle}</p>
                  {c.d && <p className="mt-2 flex-1 text-[13px] text-muted">{c.d}</p>}
                  <span className={`mt-5 inline-flex w-fit items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest ${c.cta === "Coming Soon" ? "text-muted" : "text-white"}`}>
                    {c.cta} {c.cta !== "Coming Soon" && <span aria-hidden>↗</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

/* ----------------------------- helpers ----------------------------- */

function MiniMatch({
  disc, tag, gold, a, b, note,
}: {
  disc: string; tag: string; gold?: boolean;
  a: { name: string; img: string | null }; b: { name: string; img: string | null }; note: string;
}) {
  return (
    <div className={`w-[300px] shrink-0 overflow-hidden rounded-xl border bg-card ${gold ? "border-gold/60" : "border-line"}`}>
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-white"><span className="h-1.5 w-1.5 rounded-full bg-fight" />{disc}</span>
        <span className={`text-[10px] font-extrabold uppercase ${gold ? "text-gold" : "text-muted"}`}>{tag}</span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1 p-3">
        <Mug f={a} />
        <span className="display text-xl text-fight">VS</span>
        <Mug f={b} />
      </div>
      <div className="flex items-center justify-between border-t border-line px-3 py-2.5">
        <span className="text-[11px] text-muted">{note}</span>
        <span className="text-[11px] font-extrabold uppercase text-gold">Get tickets →</span>
      </div>
    </div>
  );
}

function Mug({ f }: { f: { name: string; img: string | null } }) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <div className="relative h-16 w-16 overflow-hidden rounded-full border border-line bg-card-2">
        {f.img ? (
          <Image src={f.img} alt={f.name} fill sizes="64px" className="object-cover object-top" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-bold text-white/40">{f.name[0]}</div>
        )}
      </div>
      <span className="line-clamp-2 text-[11px] font-bold uppercase leading-tight text-white">{f.name}</span>
    </div>
  );
}

function BigCorner({
  name, record, img, flip,
}: {
  name: string; record: string; img: string; flip?: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-48 w-full max-w-[220px] overflow-hidden rounded-xl md:h-72">
        <Image src={img} alt={name} fill sizes="(max-width:768px) 50vw, 220px" className={`object-cover object-top ${flip ? "scale-x-[-1]" : ""}`} />
      </div>
      <p className="display mt-4 text-3xl uppercase text-white md:text-5xl">{name}</p>
      {record && <p className="mt-1 text-sm font-bold text-gold">{record}</p>}
    </div>
  );
}
