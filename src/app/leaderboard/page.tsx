import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LeaderboardPage() {
  const me = await getCurrentUser();

  const grouped = await prisma.pick.groupBy({
    by: ["userId"],
    _sum: { points: true },
    _count: { _all: true },
  });

  const users = await prisma.user.findMany({
    where: { role: "USER" },
    select: { id: true, name: true },
  });
  const nameMap = new Map(users.map((u) => [u.id, u.name]));

  const rows = users
    .map((u) => {
      const g = grouped.find((x) => x.userId === u.id);
      return {
        id: u.id,
        name: u.name,
        points: g?._sum.points ?? 0,
        picks: g?._count._all ?? 0,
      };
    })
    .sort((a, b) => b.points - a.points || b.picks - a.picks);

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-8 md:py-12">
      <h1 className="display text-4xl font-bold uppercase md:text-5xl">
        Leaderboard
      </h1>
      <p className="mt-2 text-sm text-muted md:text-base">
        10 points for every correct fight prediction.
      </p>

      <div className="mt-6 space-y-2">
        {rows.length === 0 && (
          <div className="rounded-xl border border-border bg-surface p-6 text-center text-muted">
            No players yet. Be the first to make picks!
          </div>
        )}
        {rows.map((r, i) => {
          const isMe = me?.id === r.id;
          return (
            <div
              key={r.id}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                isMe
                  ? "border-red bg-red/10"
                  : i < 3
                    ? "border-gold/40 bg-surface"
                    : "border-border bg-surface"
              }`}
            >
              <div className="display w-7 text-center text-lg font-bold">
                {medals[i] ?? i + 1}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">
                  {r.name}
                  {isMe && (
                    <span className="ml-2 rounded-full bg-red px-2 py-0.5 text-[9px] font-bold uppercase text-white">
                      You
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-muted">{r.picks} picks made</div>
              </div>
              <div className="text-right">
                <div className="display text-xl font-bold text-gold">
                  {r.points}
                </div>
                <div className="text-[10px] uppercase text-muted">pts</div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
