import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // töm tabellen
  await prisma.todo.deleteMany()

  // seeda två todos
  await prisma.todo.createMany({
    data: [
      {
        title: 'Köpa havremjölk',
        deadline: new Date('2025-11-10'),
        completed: true,
      },
      {
        title: 'Plugga Vue och Cypress',
        deadline: new Date('2025-11-30'),
        completed: false,
      },
    ],
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
