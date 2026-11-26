import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact ETFC – Ethiopian Fight Championship",
  description: "Sponsorships, fighter enquiries, media and fan questions – we would love to hear from you.",
};

const SOCIALS = [
  { p: "YouTube", h: "@etfc-official" },
  { p: "TikTok", h: "@et.fighting.championship" },
  { p: "Instagram", h: "@etfc_figting_promo" },
  { p: "Facebook", h: "Coming soon" },
];

export default function ContactPage() {
  return (
    <main className="bg-ink">
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact"
        title="Contact Us"
        subtitle="Sponsorships, fighter enquiries, media and fan questions – we would love to hear from you."
      />

      <section className="section">
        <div className="etfc-container grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="display text-3xl uppercase text-white">Ethiopian Fight Championship</h2>
            <p className="mt-3 text-sm text-muted">Use the form to reach the ETFC team.</p>

            <p className="eyebrow mt-8">Follow ETFC</p>
            <div className="mt-4 space-y-3">
              {SOCIALS.map((s) => (
                <div key={s.p} className="flex items-center justify-between rounded-xl border border-line bg-card px-4 py-3">
                  <span className="font-bold text-white">{s.p}</span>
                  <span className="text-sm text-gold">{s.h}</span>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
