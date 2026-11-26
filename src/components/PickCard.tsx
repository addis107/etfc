"use client";

import { useState, useTransition } from "react";
import FighterAvatar from "./FighterAvatar";
import { submitPick } from "@/app/actions/picks";

type Fighter = {
  id: string;
  name: string;
  nickname: string | null;
  photoUrl: string | null;
};

export default function PickCard({
  fightId,
  discipline,
  fighterA,
  fighterB,
  initialPick,
  locked,
  winnerId,
}: {
  fightId: string;
  discipline: string | null;
  fighterA: Fighter;
  fighterB: Fighter;
  initialPick: string | null;
  locked: boolean;
  winnerId: string | null;
}) {
  const [pick, setPick] = useState<string | null>(initialPick);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function choose(id: string) {
    if (locked || pending) return;
    const prev = pick;
    setPick(id);
    setError(null);
    startTransition(async () => {
      const res = await submitPick(fightId, id);
      if (res?.error) {
        setPick(prev);
        setError(res.error);
      }
    });
  }

  function Side({ f }: { f: Fighter }) {
    const selected = pick === f.id;
    const isWinner = winnerId === f.id;
    const isLoser = locked && winnerId && winnerId !== f.id;
    return (
      <button
        onClick={() => choose(f.id)}
        disabled={locked || pending}
        className={`flex flex-1 flex-col items-center gap-2 rounded-xl border p-3 transition ${
          selected
            ? "border-red bg-red/10"
            : "border-border bg-surface-2"
        } ${isWinner ? "border-gold bg-gold/10" : ""} ${
          isLoser ? "opacity-40" : ""
        } ${locked ? "cursor-default" : "active:scale-[0.98]"}`}
      >
        <FighterAvatar name={f.name} photoUrl={f.photoUrl} size={56} />
        <span className="text-center text-sm font-semibold leading-tight">
          {f.name}
        </span>
        {f.nickname && (
          <span className="text-[11px] text-muted">&ldquo;{f.nickname}&rdquo;</span>
        )}
        {selected && !locked && (
          <span className="rounded-full bg-red px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            Your Pick
          </span>
        )}
        {isWinner && (
          <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase text-black">
            Winner
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-wide text-muted">
          {discipline || "Fight"}
        </span>
        {locked ? (
          <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase text-muted">
            Locked
          </span>
        ) : pick ? (
          <span className="text-[10px] font-semibold uppercase text-red">
            Picked{pending ? " · saving…" : " ✓"}
          </span>
        ) : (
          <span className="text-[10px] font-semibold uppercase text-gold">
            Tap to pick
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Side f={fighterA} />
        <span className="display text-lg font-bold text-muted">VS</span>
        <Side f={fighterB} />
      </div>

      {error && <p className="mt-2 text-center text-xs text-red">{error}</p>}
    </div>
  );
}
