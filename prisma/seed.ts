import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding ETFC Fan Zone...");

  // Clean slate
  await prisma.pick.deleteMany();
  await prisma.fight.deleteMany();
  await prisma.event.deleteMany();
  await prisma.fighter.deleteMany();
  await prisma.user.deleteMany();

  // Admin account (for you to manage fights/results)
  const adminPass = await bcrypt.hash("admin1234", 10);
  await prisma.user.create({
    data: {
      name: "ETFC Admin",
      phone: "0900000000",
      passwordHash: adminPass,
      role: "ADMIN",
    },
  });

  // A couple of demo fans so the leaderboard isn't empty
  const fanPass = await bcrypt.hash("fan1234", 10);
  const fans = await Promise.all(
    [
      { name: "Abel T.", phone: "0911111111" },
      { name: "Hanna M.", phone: "0922222222" },
      { name: "Dawit K.", phone: "0933333333" },
    ].map((f) =>
      prisma.user.create({
        data: { ...f, passwordHash: fanPass, role: "USER" },
      })
    )
  );

  // Fighters
  const fightersData = [
    { name: "Yohannes Getachew", nickname: "The Lion", wins: 8, losses: 1, draws: 0, weightClass: "Lightweight", discipline: "MMA" },
    { name: "Samuel Bekele", nickname: "Thunder", wins: 6, losses: 2, draws: 0, weightClass: "Lightweight", discipline: "MMA" },
    { name: "Mikael Tadesse", nickname: "Iron Fist", wins: 10, losses: 0, draws: 0, weightClass: "Welterweight", discipline: "Boxing" },
    { name: "Nahom Girma", nickname: "The Hammer", wins: 5, losses: 3, draws: 1, weightClass: "Welterweight", discipline: "Boxing" },
    { name: "Robel Alemu", nickname: "Cobra", wins: 7, losses: 1, draws: 0, weightClass: "Featherweight", discipline: "Muay Thai" },
    { name: "Fitsum Haile", nickname: "Storm", wins: 4, losses: 2, draws: 0, weightClass: "Featherweight", discipline: "Muay Thai" },
    { name: "Dagmawi Solomon", nickname: "The Beast", wins: 9, losses: 1, draws: 0, weightClass: "Middleweight", discipline: "Kickboxing" },
    { name: "Bereket Assefa", nickname: "Wolf", wins: 6, losses: 4, draws: 0, weightClass: "Middleweight", discipline: "Kickboxing" },
  ];
  const fighters = await Promise.all(
    fightersData.map((f) => prisma.fighter.create({ data: f }))
  );

  // Upcoming event — set 10 days from today
  const eventDate = new Date();
  eventDate.setDate(eventDate.getDate() + 10);
  eventDate.setHours(20, 0, 0, 0);

  const event = await prisma.event.create({
    data: {
      name: "ETFC Volume Three",
      date: eventDate,
      location: "Millennium Hall, Addis Ababa",
      status: "UPCOMING",
    },
  });

  // Fight card (4 fights)
  const card = [
    { a: 0, b: 1, discipline: "MMA — Lightweight", order: 1 },
    { a: 2, b: 3, discipline: "Boxing — Welterweight", order: 2 },
    { a: 4, b: 5, discipline: "Muay Thai — Featherweight", order: 3 },
    { a: 6, b: 7, discipline: "Kickboxing — Middleweight (Main Event)", order: 4 },
  ];
  for (const f of card) {
    await prisma.fight.create({
      data: {
        eventId: event.id,
        fighterAId: fighters[f.a].id,
        fighterBId: fighters[f.b].id,
        discipline: f.discipline,
        order: f.order,
        status: "SCHEDULED",
      },
    });
  }

  // Give the demo fans some starting points (from a past finished event)
  await prisma.user.update({ where: { id: fans[0].id }, data: {} });

  console.log("Done! Admin login -> phone: 0900000000 / password: admin1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
