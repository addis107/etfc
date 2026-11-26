import { prisma } from "@/lib/db";
import FighterAvatar from "@/components/FighterAvatar";

export const dynamic = "force-dynamic";

export default async function FightersPage() {
  const fighters = await prisma.fighter.findMany({
    orderBy: [{ wins: "desc" }, { name: "asc" }],
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 md:py-12">
      <h1 className="display text-4xl font-bold uppercase md:text-5xl">
        Fighters
      </h1>
      <p className="mt-2 text-sm text-muted md:text-base">
        {fighters.length} athletes on the ETFC roster
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {fighters.map((f) => (
          <div
            key={f.id}
            className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition hover:border-red/50"
          >
            <FighterAvatar name={f.name} photoUrl={f.photoUrl} size={52} />
            <div className="flex-1">
              <div className="text-sm font-semibold">{f.name}</div>
              {f.nickname && (
                <div className="text-[11px] text-gold">
                  &ldquo;{f.nickname}&rdquo;
                </div>
              )}
              <div className="mt-0.5 text-[11px] text-muted">
                {[f.discipline, f.weightClass].filter(Boolean).join(" · ")}
              </div>
            </div>
            <div className="text-right">
              <div className="display text-sm font-bold">
                {f.wins}
                <span className="text-muted">-</span>
                {f.losses}
                {f.draws > 0 && <span className="text-muted">-{f.draws}</span>}
              </div>
              <div className="text-[10px] uppercase text-muted">W-L</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
