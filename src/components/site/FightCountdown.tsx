"use client";

import { useEffect, useState } from "react";

// Jan 2, 2027 · 6:00 PM Addis Ababa time (GMT+3)
const TARGET = Date.parse("2027-01-02T18:00:00+03:00");

function diff() {
  const ms = Math.max(0, TARGET - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function FightCountdown({
  variant = "blocks",
}: {
  variant?: "blocks" | "inline";
}) {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    setT(diff());
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  if (variant === "inline") {
    const pad = (n: number) => String(n).padStart(2, "0");
    return (
      <span className="font-extrabold text-gold">
        {t ? `${t.days}d ${pad(t.hours)}h ${pad(t.minutes)}m` : "—"}
      </span>
    );
  }

  const cells = [
    { v: t?.days, l: "Days" },
    { v: t?.hours, l: "Hours" },
    { v: t?.minutes, l: "Minutes" },
    { v: t?.seconds, l: "Seconds" },
  ];

  return (
    <div className="flex gap-2.5 sm:gap-3">
      {cells.map((c) => (
        <div
          key={c.l}
          className="flex min-w-[64px] flex-col items-center rounded-xl border border-line bg-ink/60 px-3 py-3 sm:min-w-[78px] sm:py-4"
        >
          <span className="display text-3xl leading-none text-gold sm:text-4xl">
            {t ? String(c.v).padStart(2, "0") : "--"}
          </span>
          <span className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-muted">
            {c.l}
          </span>
        </div>
      ))}
    </div>
  );
}
