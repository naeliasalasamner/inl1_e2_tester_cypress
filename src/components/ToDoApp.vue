<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import '../assets/TodoApp.css'

type Filter = 'all' | 'done' | 'todo'
type SortBy = 'none' | 'name' | 'deadline'

interface Todo {
  id: number
  title: string
  deadline: string // kommer som ISO-sträng från API:t
  completed: boolean
  createdAt?: string
}

const API_BASE = 'http://localhost:3000'

// state
const todos = ref<Todo[]>([])
const newTitle = ref('')
const newDeadline = ref('')
const formError = ref('')


const currentFilter = ref<Filter>('all')
const currentSort = ref<SortBy>('none')

const isFormValid = computed(
  () => newTitle.value.trim().length > 0 && newDeadline.value !== ''
)

// hämta todos från backend
async function loadTodos() {
  try {
    const res = await fetch(`${API_BASE}/todos`)
    const data = await res.json()
    todos.value = data
  } catch (err) {
    console.error('Kunde inte hämta todos:', err)
  }
}

// skapa ny todo
async function addTodo() {
  // nollställ tidigare fel
  formError.value = ''

  // enkel validering
  if (!isFormValid.value) {
    formError.value = 'Du måste ange både namn och deadline.'
    return
  }

  try {
    const res = await fetch(`${API_BASE}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle.value.trim(),
        deadline: newDeadline.value, // 'YYYY-MM-DD'
      }),
    })

    const created: Todo = await res.json()
    todos.value.push(created)

    // töm formuläret
    newTitle.value = ''
    newDeadline.value = ''
  } catch (err) {
    console.error('Kunde inte skapa todo:', err)
    formError.value = 'Något gick fel när todo skulle sparas.'
  }
}

// ta bort todo
async function removeTodo(id: number) {
  try {
    await fetch(`${API_BASE}/todos/${id}`, {
      method: 'DELETE',
    })
    todos.value = todos.value.filter((t) => t.id !== id)
  } catch (err) {
    console.error('Kunde inte ta bort todo:', err)
  }
}

// toggla completed
async function toggleTodo(todo: Todo) {
  try {
    const res = await fetch(`${API_BASE}/todos/${todo.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        completed: !todo.completed,
      }),
    })

    const updated: Todo = await res.json()
    todos.value = todos.value.map((t) =>
      t.id === updated.id ? updated : t
    )
  } catch (err) {
    console.error('Kunde inte uppdatera todo:', err)
  }
}

// helper: format datum snyggt
function formatDateForDisplay(dateStr: string): string {
  return dateStr.split('T')[0] ?? dateStr
}

// helper: overdue?
function isOverdue(todo: Todo): boolean {
  if (todo.completed) return false

  const today = new Date()
  const deadlineDate = new Date(todo.deadline)

  today.setHours(0, 0, 0, 0)
  deadlineDate.setHours(0, 0, 0, 0)

  return deadlineDate < today
}

// filter + sort
const visibleTodos = computed(() => {
  let list = todos.value

  if (currentFilter.value === 'done') {
    list = list.filter((t) => t.completed)
  } else if (currentFilter.value === 'todo') {
    list = list.filter((t) => !t.completed)
  }

  const sorted = [...list]

  if (currentSort.value === 'name') {
    sorted.sort((a, b) => a.title.localeCompare(b.title))
  } else if (currentSort.value === 'deadline') {
    sorted.sort((a, b) =>
      formatDateForDisplay(a.deadline).localeCompare(
        formatDateForDisplay(b.deadline)
      )
    )
  }

  return sorted
})

// ladda todos när komponenten mountas
onMounted(() => {
  loadTodos()
})
</script>
<template>
  <div class="todo-app">
    <!-- FORMULÄR: skapa ny todo -->
    <section>
      <h2>Skapa ny todo</h2>

     <form @submit.prevent="addTodo" data-cy="new-todo-form">
  <div>
    <label>
      Namn:
      <input
        v-model="newTitle"
        type="text"
        placeholder="Skriv en uppgift..."
        data-cy="new-todo-title"
      />
    </label>
  </div>

  <div>
    <label>
      Deadline:
      <input
        v-model="newDeadline"
        type="date"
        data-cy="new-todo-deadline"
      />
    </label>
  </div>

  <!-- Felmeddelande under fälten -->
  <p v-if="formError" class="form-error" data-cy="form-error">
    {{ formError }}
  </p>

  <button
    type="submit"
    data-cy="add-todo-button"
    :disabled="!isFormValid"
  >
    Lägg till
  </button>
</form>

    </section>

    <!-- LISTA + FILTER & SORTERING -->
    <section>
      <h2>Lista</h2>

      <div class="controls">
        <div>
          <span>Filter:</span>
          <button
            type="button"
            @click="currentFilter = 'all'"
            :class="{ active: currentFilter === 'all' }"
            data-cy="filter-all"
          >
            Alla
          </button>
          <button
            type="button"
            @click="currentFilter = 'done'"
            :class="{ active: currentFilter === 'done' }"
            data-cy="filter-done"
          >
            Endast klara
          </button>
          <button
            type="button"
            @click="currentFilter = 'todo'"
            :class="{ active: currentFilter === 'todo' }"
            data-cy="filter-todo"
          >
            Endast ofärdiga
          </button>
        </div>

        <div>
          <span>Sortera:</span>
          <button
            type="button"
            @click="currentSort = 'name'"
            :class="{ active: currentSort === 'name' }"
            data-cy="sort-name"
          >
            Namn
          </button>
          <button
            type="button"
            @click="currentSort = 'deadline'"
            :class="{ active: currentSort === 'deadline' }"
            data-cy="sort-deadline"
          >
            Deadline
          </button>
          <button
            type="button"
            @click="currentSort = 'none'"
            :class="{ active: currentSort === 'none' }"
            data-cy="sort-none"
          >
            Ingen
          </button>
        </div>
      </div>

      <ul class="todo-list" data-cy="todo-list">
        <li
          v-for="todo in visibleTodos"
          :key="todo.id"
          class="todo-item"
          :class="{ completed: todo.completed }"
          data-cy="todo-item"
        >
          <div class="todo-main">
            <input
              type="checkbox"
              :checked="todo.completed"
              @change="toggleTodo(todo)"
              data-cy="todo-toggle"
            />

            <div class="todo-text">
              <div class="todo-title">
                {{ todo.title }}
              </div>
              <div class="todo-meta">
                Deadline: {{ formatDateForDisplay(todo.deadline) }}
                <span
                  v-if="isOverdue(todo)"
                  class="overdue"
                  data-cy="todo-overdue"
                >
                  overdue
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            @click="removeTodo(todo.id)"
            class="delete-btn"
            data-cy="todo-delete"
          >
            Ta bort
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>

