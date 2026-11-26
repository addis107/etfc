"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const POINTS_PER_CORRECT = 10;

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Not authorized");
  return user;
}

export async function createFighter(formData: FormData): Promise<void> {
  await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  await prisma.fighter.create({
    data: {
      name,
      nickname: String(formData.get("nickname") || "").trim() || null,
      weightClass: String(formData.get("weightClass") || "").trim() || null,
      discipline: String(formData.get("discipline") || "").trim() || null,
      wins: Number(formData.get("wins") || 0),
      losses: Number(formData.get("losses") || 0),
      draws: Number(formData.get("draws") || 0),
    },
  });
  revalidatePath("/admin");
  revalidatePath("/fighters");
}

export async function createEvent(formData: FormData): Promise<void> {
  await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  const date = String(formData.get("date") || "");
  if (!name || !date) return;

  await prisma.event.create({
    data: {
      name,
      date: new Date(date),
      location: String(formData.get("location") || "").trim() || null,
    },
  });
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function createFight(formData: FormData): Promise<void> {
  await requireAdmin();
  const eventId = String(formData.get("eventId") || "");
  const fighterAId = String(formData.get("fighterAId") || "");
  const fighterBId = String(formData.get("fighterBId") || "");
  if (!eventId || !fighterAId || !fighterBId) return;
  if (fighterAId === fighterBId) return;

  const count = await prisma.fight.count({ where: { eventId } });
  await prisma.fight.create({
    data: {
      eventId,
      fighterAId,
      fighterBId,
      discipline: String(formData.get("discipline") || "").trim() || null,
      order: count + 1,
    },
  });
  revalidatePath("/admin");
  revalidatePath("/predict");
}

// Record a result and award points to everyone who picked correctly.
export async function setFightResult(fightId: string, winnerId: string) {
  await requireAdmin();
  const fight = await prisma.fight.findUnique({ where: { id: fightId } });
  if (!fight) return { error: "Fight not found." };
  if (winnerId !== fight.fighterAId && winnerId !== fight.fighterBId)
    return { error: "Winner must be one of the two fighters." };

  await prisma.$transaction([
    prisma.fight.update({
      where: { id: fightId },
      data: { status: "FINISHED", winnerId },
    }),
    // Correct picks earn points
    prisma.pick.updateMany({
      where: { fightId, predictedWinnerId: winnerId },
      data: { points: POINTS_PER_CORRECT },
    }),
    // Wrong picks earn nothing
    prisma.pick.updateMany({
      where: { fightId, predictedWinnerId: { not: winnerId } },
      data: { points: 0 },
    }),
  ]);

  revalidatePath("/admin");
  revalidatePath("/leaderboard");
  revalidatePath("/predict");
  return { ok: true };
}
