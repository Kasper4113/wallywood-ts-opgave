import { prisma } from "../src/prisma.js"
import { readFileSync } from "node:fs";
import bcrypt from "bcrypt";

const seed = async () => {

  // Indlæser JSON-filer
  const users = JSON.parse(
    readFileSync("./prisma/data/user.json", "utf-8")
  );

  const cartlines = JSON.parse(
    readFileSync("./prisma/data/cartlines.json", "utf-8")
  );

  const genre = JSON.parse(
    readFileSync("./prisma/data/genre.json", "utf-8")
  );

  const poster = JSON.parse(
    readFileSync("./prisma/data/poster.json", "utf-8")
  );

  const genrePosterRel = JSON.parse(
    readFileSync("./prisma/data/genrePosterRel.json", "utf-8")
  );

  // Sletter eksisterende data
  await prisma.genrePosterRel.deleteMany();
  await prisma.cartline.deleteMany();
  await prisma.poster.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.user.deleteMany();

  // Opretter data
  await prisma.user.createMany({
    data: await Promise.all(users.map(async (user: { password: string }) => ({
      ...user,
      password: await bcrypt.hash(user.password, 10)
    })))
  });

  await prisma.genre.createMany({
    data: genre
  });

  await prisma.poster.createMany({
    data: poster
  });

  await prisma.genrePosterRel.createMany({
    data: genrePosterRel
  });

  await prisma.cartline.createMany({
    data: cartlines
  });

  console.log("Seeding completed");

};

seed().finally(() => prisma.$disconnect());
