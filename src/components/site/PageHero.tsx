import Link from "next/link";

export default function PageHero({
  crumb,
  eyebrow,
  title,
  subtitle,
}: {
  crumb: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative -mt-[72px] overflow-hidden border-b border-line bg-gradient-to-br from-[#1a0507] via-ink to-ink">
      {/* faint brand watermark */}
      <span className="display pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none text-[22vw] leading-none text-white/[0.03]">
        ETFC
      </span>
      {/* red glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_15%_0%,rgba(200,0,10,0.25),transparent_60%)]" />

      <div className="etfc-container relative pb-12 pt-[110px] md:pb-16 md:pt-[130px]">
        <nav className="flex items-center gap-2 text-[11px] font-semibold text-muted">
          <Link href="/" className="text-gold">ETFC</Link>
          <span className="text-white/30">/</span>
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="text-white/30">/</span>
          <span className="text-white/80">{crumb}</span>
        </nav>

        {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
        <h1 className="display mt-3 text-5xl uppercase leading-[0.95] text-white md:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-[15px] text-muted md:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
