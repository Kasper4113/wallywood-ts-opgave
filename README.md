## Installation

1. Klon projektet:

   ```bash
   git clone https://github.com/Kasper4113/wallywood-ts-opgave.git
   cd wallywood-ts-opgave
   ```

2. Installer afhængigheder:

   ```bash
   npm install
   ```

3. Opret en `.env`-fil i projektets rod:

   ```env
   PORT=4000
   DATABASE_URL="file:./dev.db"
   ```

   Nåede ikke til at lave bcrypt koderne

## Databaseopsætning

Generér Prisma Client og kør migrationer, så databasen og tabellerne oprettes:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Vil du se indholdet i databasen, kan du åbne Prisma Studio:

```bash
npm run prisma:studio
```

## Seeding

Fyld databasen med testdata:

```bash
npm run seed
```

Vil du nulstille databasen helt (sletter alle data og kører migrationer igen):

```bash
npm run reset
```

## Opstart af API'et

Start udviklingsserveren (genstarter automatisk ved ændringer):

```bash
npm run dev
```

API'et kører nu på `http://localhost:4000`.