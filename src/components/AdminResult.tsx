"use client";

import { useTransition } from "react";
import { setFightResult } from "@/app/actions/admin";

export default function AdminResult({
  fightId,
  fighterA,
  fighterB,
  winnerId,
}: {
  fightId: string;
  fighterA: { id: string; name: string };
  fighterB: { id: string; name: string };
  winnerId: string | null;
}) {
  const [pending, start] = useTransition();

  function pick(id: string) {
    start(async () => {
      await setFightResult(fightId, id);
    });
  }

  return (
    <div className="mt-2 flex gap-2">
      {[fighterA, fighterB].map((f) => (
        <button
          key={f.id}
          onClick={() => pick(f.id)}
          disabled={pending}
          className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
            winnerId === f.id
              ? "border-gold bg-gold/15 text-gold"
              : "border-border bg-surface-2 text-text"
          } disabled:opacity-50`}
        >
          {winnerId === f.id ? "✓ " : ""}
          {f.name} won
        </button>
      ))}
    </div>
  );
}
