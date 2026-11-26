import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "ETFC Fighters – Athletes of the Ethiopian Fight Championship",
  description: "The fighters representing Ethiopian combat sports inside the ETFC cage.",
};

const IMG: Record<string, string> = {
  "Robel": "/etfc/fighters/robel.webp",
  "Edris": "/etfc/fighters/edris.png",
  "Jhonny": "/etfc/fighters/jhonny.png",
  "Nikatehilina": "/etfc/fighters/nikatehilina.png",
  "Titan": "/etfc/fighters/titan.png",
  "Adagn": "/etfc/fighters/adagn.png",
  "Sedo (Kamil Negash)": "/etfc/fighters/sedo.png",
  "Mesfin Biru": "/etfc/fighters/mesfin.png",
  "Abreham Alem": "/etfc/fighters/abreham.png",
  "Rebik Sani": "/etfc/fighters/rebik.webp",
};

const GROUPS = [
  { disc: "MMA", names: ["Robel", "Edris", "Jhonny", "Nikatehilina", "Titan", "Adagn", "Boyika", "Kaleab", "Sedo (Kamil Negash)"] },
  { disc: "Boxing", names: ["Desalegn", "Esubalew", "Mesfin Biru", "Abreham Alem", "Fikremariam Desalegn", "Surafel", "Abel Abatye", "Abenezer", "Biniyam", "Ermias Mesfin", "Fitiwi", "Haymanot (Tyson)"] },
  { disc: "Muay Thai", names: ["Rebik Sani", "Frezer", "Habtamu", "Zahara", "Adis"] },
];

function initials(n: string) {
  return n.replace(/\(.*\)/, "").trim().split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default function AthletesPage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="Athletes"
        eyebrow="Athletes"
        title="Meet Our Athletes"
        subtitle="The fighters representing Ethiopian combat sports inside the ETFC cage."
      />

      {GROUPS.map((g, gi) => (
        <section key={g.disc} className={`section ${gi % 2 ? "border-y border-line bg-dark" : ""}`}>
          <div className="etfc-container">
            <div className="flex items-center gap-3">
              <h2 className="display text-3xl uppercase text-white md:text-4xl">{g.disc}</h2>
              <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-extrabold text-ink">{g.names.length}</span>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {g.names.map((name) => (
                <Link key={name} href="/athletes" className="lift group overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="relative h-56 overflow-hidden bg-gradient-to-b from-card-2 to-ink">
                    {IMG[name] ? (
                      <Image src={IMG[name]} alt={name} fill sizes="(max-width:640px) 50vw, 25vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="display text-5xl text-white/15">{initials(name)}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                    <span className="absolute left-3 top-3 rounded-md bg-fight px-2 py-0.5 text-[9px] font-extrabold uppercase text-white">{g.disc}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="display text-lg uppercase leading-tight text-white">{name}</h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-gold">View Profile →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section">
        <div className="etfc-container">
          <div className="hatch relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#1a0507] to-card p-10 text-center md:p-14">
            <h2 className="display text-4xl uppercase text-white md:text-5xl">Think You Belong in the Cage?</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted">Register as an ETFC athlete and fight on Ethiopia's professional stage.</p>
            <Link href="/athlete-registration" className="btn-gold mx-auto mt-7">Register as an Athlete →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
