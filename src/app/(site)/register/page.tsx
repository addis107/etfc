import type { Metadata } from "next";
import RegisterForm from "@/components/site/RegisterForm";

export const metadata: Metadata = {
  title: "Register · ETFC – Ethiopian Fight Championship",
  description: "Tickets, merchandise, fight results and fighter news – all in one ETFC account.",
};

export default function RegisterPage() {
  return (
    <main className="relative -mt-[72px] overflow-hidden border-b border-line bg-gradient-to-br from-[#1a0507] via-ink to-ink">
      <span className="display pointer-events-none absolute -right-10 bottom-0 select-none text-[26vw] leading-none text-white/[0.03]">
        ETFC
      </span>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_15%_0%,rgba(200,0,10,0.25),transparent_60%)]" />

      <div className="etfc-container relative grid min-h-[100svh] items-center gap-12 pb-16 pt-[120px] md:grid-cols-2">
        {/* Promo */}
        <div>
          <p className="eyebrow">Ethiopian Fighting Championship</p>
          <h1 className="display mt-4 text-6xl uppercase leading-[0.9] text-white md:text-8xl">
            Ethiopia<br /><span className="text-gold">Fights Here.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Tickets, merchandise, fight results and fighter news – all in one ETFC account.
          </p>
        </div>

        {/* Form */}
        <div className="w-full">
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}
