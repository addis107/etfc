import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import PickCard from "@/components/PickCard";

export const dynamic = "force-dynamic";

export default async function PredictPage() {
  const user = await getCurrentUser();

  const event = await prisma.event.findFirst({
    where: { status: { in: ["UPCOMING", "LIVE"] } },
    orderBy: { date: "asc" },
    include: {
      fights: {
        orderBy: { order: "asc" },
        include: { fighterA: true, fighterB: true },
      },
    },
  });

  const picks = user
    ? await prisma.pick.findMany({
        where: {
          userId: user.id,
          fightId: { in: event?.fights.map((f) => f.id) ?? [] },
        },
      })
    : [];
  const pickMap = new Map(picks.map((p) => [p.fightId, p.predictedWinnerId]));

  const locked = event ? new Date() >= event.date : false;

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-8 md:py-12">
      <h1 className="display text-4xl font-bold uppercase md:text-5xl">
        Make Your Picks
      </h1>
      {event ? (
        <p className="mt-2 text-sm text-muted md:text-base">
          {event.name} · {locked ? "Picks locked" : "Tap a fighter to predict"}
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted">No open fight night right now.</p>
      )}

      {!user && event && (
        <div className="mt-4 rounded-xl border border-red/40 bg-red/10 p-4 text-sm">
          <p className="font-semibold">Log in to lock in your picks</p>
          <p className="mt-1 text-muted">
            Create a free account to play and earn points.
          </p>
          <div className="mt-3 flex gap-2">
            <Link
              href="/signup"
              className="flex-1 rounded-lg bg-red py-2.5 text-center text-sm font-bold text-white"
            >
              Sign up
            </Link>
            <Link
              href="/login"
              className="flex-1 rounded-lg border border-border py-2.5 text-center text-sm font-semibold"
            >
              Log in
            </Link>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {event?.fights.map((f) => (
          <PickCard
            key={f.id}
            fightId={f.id}
            discipline={f.discipline}
            fighterA={f.fighterA}
            fighterB={f.fighterB}
            initialPick={pickMap.get(f.id) ?? null}
            locked={locked || f.status === "FINISHED" || !user}
            winnerId={f.winnerId}
          />
        ))}
      </div>

      {user && event && !locked && (
        <p className="mt-4 text-center text-xs text-muted">
          Your picks save automatically. You can change them until the event
          starts.
        </p>
      )}
    </main>
  );
}
