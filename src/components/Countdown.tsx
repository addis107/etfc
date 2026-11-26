"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

export default function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = now === null ? 0 : new Date(target).getTime() - now;
  const { d, h, m, s } = parts(diff);
  const cells = [
    { v: d, label: "Days" },
    { v: h, label: "Hrs" },
    { v: m, label: "Min" },
    { v: s, label: "Sec" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {cells.map((c) => (
        <div
          key={c.label}
          className="rounded-xl border border-border bg-surface-2 py-3 text-center"
        >
          <div className="display text-2xl font-bold tabular-nums text-text">
            {now === null ? "--" : String(c.v).padStart(2, "0")}
          </div>
          <div className="text-[10px] uppercase tracking-wide text-muted">
            {c.label}
          </div>
        </div>
      ))}
    </div>
  );
}
