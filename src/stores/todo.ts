import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Todo {
  id: string
  title: string
  completed: boolean
}

const API_URL = 'http://localhost:3001/todos'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const totalTodos = computed(() => todos.value.length)
  const completedTodos = computed(() => todos.value.filter((t) => t.completed).length)

  async function fetchTodos() {
    loading.value = true
    error.value = null
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Erro ao carregar tarefas')
      todos.value = await response.json()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro desconhecido'
    } finally {
      loading.value = false
    }
  }

  async function addTodo(title: string) {
    if (!title.trim()) return
    loading.value = true
    error.value = null
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), completed: false })
      })
      if (!response.ok) throw new Error('Erro ao adicionar tarefa')
      const newTodo: Todo = await response.json()
      todos.value.push(newTodo)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao criar tarefa'
    } finally {
      loading.value = false
    }
  }

  async function toggleTodo(id: string) {
    const target = todos.value.find((t) => t.id === id)
    if (!target) return

    error.value = null
    try {
      const updatedStatus = !target.completed
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: updatedStatus })
      })
      if (!response.ok) throw new Error('Erro ao atualizar tarefa')
      target.completed = updatedStatus
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao atualizar estado'
    }
  }

  async function deleteTodo(id: string) {
    error.value = null
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Erro ao apagar tarefa')
      todos.value = todos.value.filter((t) => t.id !== id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao eliminar tarefa'
    }
  }

  return {
    todos,
    loading,
    error,
    totalTodos,
    completedTodos,
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo
  }
})