import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const agg = await prisma.pick.aggregate({
    where: { userId: user.id },
    _sum: { points: true },
    _count: { _all: true },
  });
  const correct = await prisma.pick.count({
    where: { userId: user.id, points: { gt: 0 } },
  });

  const totalPoints = agg._sum.points ?? 0;
  const totalPicks = agg._count._all;

  return (
    <main className="mx-auto w-full max-w-xl px-5 py-8 md:py-12">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red display text-2xl font-bold">
          {user.name.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <h1 className="display text-2xl font-bold">{user.name}</h1>
          <p className="text-sm text-muted">{user.phone}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="Points" value={totalPoints} accent />
        <Stat label="Picks" value={totalPicks} />
        <Stat label="Correct" value={correct} />
      </div>

      {user.role === "ADMIN" && (
        <a
          href="/admin"
          className="mt-6 block rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-center text-sm font-semibold text-gold"
        >
          ⚙️ Open Admin Panel
        </a>
      )}

      <form action={logout} className="mt-6">
        <button className="w-full rounded-xl border border-border py-3.5 text-sm font-semibold text-muted">
          Log out
        </button>
      </form>
    </main>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 text-center">
      <div
        className={`display text-3xl font-bold ${accent ? "text-gold" : "text-text"}`}
      >
        {value}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-wide text-muted">
        {label}
      </div>
    </div>
  );
}
