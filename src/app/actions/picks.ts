"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

// Save or update a single pick for a fight. Locks once the event date passes.
export async function submitPick(fightId: string, predictedWinnerId: string) {
  const user = await getCurrentUser();
  if (!user) return { error: "Please log in to make picks." };

  const fight = await prisma.fight.findUnique({
    where: { id: fightId },
    include: { event: true },
  });
  if (!fight) return { error: "Fight not found." };
  if (fight.status === "FINISHED" || new Date() >= fight.event.date) {
    return { error: "Picks are locked for this fight." };
  }
  if (
    predictedWinnerId !== fight.fighterAId &&
    predictedWinnerId !== fight.fighterBId
  ) {
    return { error: "Invalid pick." };
  }

  await prisma.pick.upsert({
    where: { userId_fightId: { userId: user.id, fightId } },
    create: { userId: user.id, fightId, predictedWinnerId },
    update: { predictedWinnerId },
  });

  revalidatePath("/predict");
  return { ok: true };
}
