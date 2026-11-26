import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { createEvent, createFighter, createFight } from "@/app/actions/admin";
import AdminResult from "@/components/AdminResult";

export const dynamic = "force-dynamic";

function fmt(d: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const [events, fighters] = await Promise.all([
    prisma.event.findMany({
      orderBy: { date: "desc" },
      include: {
        fights: {
          orderBy: { order: "asc" },
          include: { fighterA: true, fighterB: true },
        },
      },
    }),
    prisma.fighter.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-8 md:py-12">
      <h1 className="display text-4xl font-bold uppercase md:text-5xl">
        Admin Panel
      </h1>
      <p className="mt-1 text-sm text-muted">
        Add fighters, create fight nights, enter results.
      </p>

      {/* Create event */}
      <Section title="➕ New Fight Night">
        <form action={createEvent} className="space-y-3">
          <Input name="name" placeholder="Event name (e.g. ETFC Volume Four)" />
          <Input name="date" type="datetime-local" />
          <Input name="location" placeholder="Location (optional)" />
          <Submit>Create event</Submit>
        </form>
      </Section>

      {/* Create fighter */}
      <Section title="➕ New Fighter">
        <form action={createFighter} className="space-y-3">
          <Input name="name" placeholder="Fighter name" />
          <Input name="nickname" placeholder="Nickname (optional)" />
          <div className="grid grid-cols-2 gap-3">
            <Input name="discipline" placeholder="Discipline" />
            <Input name="weightClass" placeholder="Weight class" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Input name="wins" type="number" placeholder="Wins" />
            <Input name="losses" type="number" placeholder="Losses" />
            <Input name="draws" type="number" placeholder="Draws" />
          </div>
          <Submit>Add fighter</Submit>
        </form>
      </Section>

      {/* Create fight */}
      <Section title="➕ Add Fight to Event">
        {events.length === 0 || fighters.length < 2 ? (
          <p className="text-sm text-muted">
            Create an event and at least two fighters first.
          </p>
        ) : (
          <form action={createFight} className="space-y-3">
            <Select name="eventId" label="Event">
              {events.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </Select>
            <Select name="fighterAId" label="Fighter A">
              {fighters.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </Select>
            <Select name="fighterBId" label="Fighter B">
              {fighters.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </Select>
            <Input name="discipline" placeholder="Discipline / class (optional)" />
            <Submit>Add fight</Submit>
          </form>
        )}
      </Section>

      {/* Events + results */}
      <h2 className="display mt-8 text-xl font-bold">Events & Results</h2>
      <div className="mt-3 space-y-4">
        {events.map((e) => (
          <div key={e.id} className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="display text-lg font-bold">{e.name}</div>
                <div className="text-xs text-muted">{fmt(e.date)}</div>
              </div>
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase text-muted">
                {e.status}
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {e.fights.map((f) => (
                <div key={f.id} className="rounded-xl border border-border bg-surface-2 p-3">
                  <div className="text-xs text-muted">{f.discipline}</div>
                  <div className="text-sm font-semibold">
                    {f.fighterA.name} vs {f.fighterB.name}
                  </div>
                  <AdminResult
                    fightId={f.id}
                    fighterA={f.fighterA}
                    fighterB={f.fighterB}
                    winnerId={f.winnerId}
                  />
                </div>
              ))}
              {e.fights.length === 0 && (
                <p className="text-xs text-muted">No fights added yet.</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="h-8" />
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5 rounded-2xl border border-border bg-surface p-4">
      <h2 className="display mb-3 text-base font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-red"
    />
  );
}

function Select({
  name,
  label,
  children,
}: {
  name: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-muted">{label}</span>
      <select
        name={name}
        className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-red"
      >
        {children}
      </select>
    </label>
  );
}

function Submit({ children }: { children: React.ReactNode }) {
  return (
    <button className="w-full rounded-lg bg-red py-2.5 text-sm font-bold text-white">
      {children}
    </button>
  );
}
