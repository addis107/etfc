"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
  {
    img: "/etfc/slides/hero-2.webp",
    badge: "Inside the Octagon",
    title: "Empowering Ethiopian Talent",
    text: "Experience the passion, discipline, and power of Ethiopian combat sports. Discover the fighters making history inside the cage.",
  },
  {
    img: "/etfc/slides/hero-1.webp",
    badge: "Fight Night History",
    title: "Celebrating Champions,",
    text: "Two fight nights. Eighteen bouts. Every round a step toward the international stage.",
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const n = SLIDES.length;

  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % n), 6000);
    return () => clearInterval(t);
  }, [n]);

  return (
    <section className="relative -mt-[72px] grid min-h-[max(600px,100svh)] grid-rows-1 overflow-hidden border-b border-line">
      {/* Slides */}
      {SLIDES.map((s, idx) => (
        <div
          key={idx}
          className={`relative col-start-1 row-start-1 transition-opacity duration-700 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={idx !== i}
        >
          <Image
            src={s.img}
            alt=""
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover object-[center_20%]"
          />
          {/* darken + left-weighted gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 col-start-1 row-start-1 flex items-center">
        <div className="etfc-container w-full pt-[72px]">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center rounded-full bg-fight px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
              {SLIDES[i].badge}
            </span>
            <h2 className="display text-[15vw] font-normal uppercase leading-[0.92] text-white sm:text-[11vw] md:text-[7.5rem] lg:text-[8.5rem]">
              {SLIDES[i].title}
            </h2>
            <p className="mt-5 max-w-xl text-base text-white/80 md:text-lg">
              {SLIDES[i].text}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/results" className="btn-gold">
                View Results
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/history" className="btn-outline">
                Event History
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-0 z-20 w-full">
        <div className="etfc-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-8 bg-gold" : "w-4 bg-white/40"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous"
              onClick={() => go(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold hover:text-gold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              aria-label="Next"
              onClick={() => go(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold hover:text-gold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
