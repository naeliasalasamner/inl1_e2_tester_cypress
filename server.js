import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()

app.use(
  cors({
    origin: 'http://localhost:5174',
  })
)

app.use(express.json())

// SEED
async function initDb() {
  const count = await prisma.todo.count()
  console.log('Todo count i DB:', count)

  if (count === 0) {
    console.log('DB tom, seedar exempel-todos...')

    await prisma.todo.createMany({
      data: [
        {
          title: 'Köpa havremjölk',
          deadline: new Date('2025-11-10'), // ✅ rätt fältnamn
          completed: true,
        },
        {
          title: 'Plugga Vue and Cypress',
          deadline: new Date('2025-11-30'), // ✅ rätt fältnamn
          completed: false,
        },
      ],
    })
  } else {
    console.log(`DB har redan ${count} todos, hoppar över seed.`)
  }
}

// GET /todos
app.get('/todos', async (req, res) => {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { id: 'asc' },
    })
    res.json(todos)
  } catch (err) {
    console.error(err) // ✅ conslole -> console
    res.status(500).json({ error: 'Failed to fetch todos' })
  }
})

// POST /todos
app.post('/todos', async (req, res) => {
  try {
    const { title, deadline, completed } = req.body

    if (!title || !deadline) {
      return res.status(400).json({ error: 'title och deadline krävs' })
    }

    const todo = await prisma.todo.create({
      data: {
        title,
        deadline: new Date(deadline),
        completed: completed ?? false,
      },
    })

    res.status(201).json(todo)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to create todo' })
  }
})

// PATCH /todos/:id
app.patch('/todos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id) // ✅ NUmber -> Number
    const { title, deadline, completed } = req.body

    const data = {}
    if (title !== undefined) data.title = title
    if (deadline !== undefined) data.deadline = new Date(deadline)
    if (completed !== undefined) data.completed = completed

    const updated = await prisma.todo.update({
      where: { id },
      data,
    })

    res.json(updated)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to update todo' })
  }
})

// DELETE /todos/:id
app.delete('/todos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    await prisma.todo.delete({
      where: { id },
    })

    res.status(204).send()
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to delete todo' })
  }
})

const PORT = 3000

app.listen(PORT, () => {
  console.log(`API kör på http://localhost:${PORT}`)
  initDb().catch((err) => {
    console.error('Kunde inte seeda DB:', err) // ✅ punkt -> komma
  })
})
