# Todo App – Skolprojekt

Detta är ett skolprojekt där en enkel **Todo-applikation** har byggts med frontend, backend, databas och end-to-end-tester.

---

## Projektets syfte

Projektets syfte är att öva på:

- Vue i frontend
- Node.js och Express i backend
- Databashantering med Prisma
- End-to-end-tester med Cypress

---

## Funktioner

- Visa todos från databasen
- Skapa nya todos (titel + deadline)
- Markera todos som klara eller ofärdiga
- Ta bort todos
- Visa overdue-indikator för passerad deadline
- Filtrera todos (alla / klara / ofärdiga)
- Sortera todos (namn / deadline)
- End-to-end-tester med Cypress

---

## Tekniker

- Vue 3 + Vite (frontend)
- Node.js + Express (backend)
- Prisma + SQLite (databas)
- Cypress (tester)

---

## Installation

Installera projektets dependencies:

```bash
npm install
```

---

## Databas (Prisma)

Skapa databasen och kör migrationer:

```bash
npx prisma migrate dev
```

(Valfritt) Öppna Prisma Studio:

```bash
npx prisma studio
```

---

## Starta applikationen

### Backend (API)

```bash
npm run server
```

Backend körs på:

```
http://localhost:3000
```

När servern startar seedas databasen automatiskt med två exempel-todos om databasen är tom.

---

### Frontend (Vue)

```bash
npm run dev
```

Frontend körs på:

```
http://localhost:5173
```

---

## Tester (Cypress)

Starta Cypress i GUI-läge:

```bash
npm run cypress:open
```

Kör tester headless:

```bash
npm run cypress:run
```

Testerna:

- återställer databasen inför varje test
- testar applikationen som en användare (skapa, uppdatera och ta bort todos)

---

## Projektstruktur (översikt)

```text
src/                Vue frontend
server.js           Express backend
prisma/             Prisma schema + SQLite-databas
cypress/            Cypress E2E-tester
scripts/resetDb.mjs Script för att återställa databasen inför tester
```

---

## Kommentar

Projektet är gjort som ett inlärningsprojekt och fokuserar på att:

- koppla ihop frontend och backend
- arbeta med databas via Prisma
- skriva fungerande end-to-end-tester
