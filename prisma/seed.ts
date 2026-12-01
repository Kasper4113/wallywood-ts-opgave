import { prisma } from "../src/prisma.js"
import { readFileSync } from "node:fs";

const seed = async () => {

  // Indlæser JSON-filer
//   const brands = JSON.parse(
//     readFileSync("./prisma/data/brands.json", "utf-8")
//   );



  // Sletter eksisterende data
//   await prisma.car.deleteMany();
  


  // Opretter bilmærker
//   await prisma.brand.createMany({
//     data: brands
//   });



  console.log("Seeding completed");

};

seed().finally(() => prisma.$disconnect());
