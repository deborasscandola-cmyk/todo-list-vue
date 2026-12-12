import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTodoStore } from '../src/stores/todo'

describe('Todo Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.restoreAllMocks()
  })

  it('inicia com a lista de tarefas vazia', () => {
    const store = useTodoStore()
    expect(store.todos).toEqual([])
    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()
  })

  it('carrega tarefas da API com sucesso', async () => {
    const mockTodos = [
      { id: '1', title: 'Estudar Pinia', completed: false },
      { id: '2', title: 'Escrever testes', completed: true }
    ]

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockTodos
    })

    const store = useTodoStore()
    await store.fetchTodos()

    expect(store.todos).toEqual(mockTodos)
    expect(store.totalTodos).toBe(2)
    expect(store.completedTodos).toBe(1)
    expect(store.error).toBeNull()
  })

  it('adiciona uma nova tarefa', async () => {
    const createdTodo = { id: '3', title: 'Nova tarefa', completed: false }

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => createdTodo
    })

    const store = useTodoStore()
    await store.addTodo('Nova tarefa')

    expect(store.todos).toContainEqual(createdTodo)
  })

  it('marca uma tarefa como concluída', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({})
    })

    const store = useTodoStore()
    store.todos = [{ id: '1', title: 'Testar toggle', completed: false }]

    await store.toggleTodo('1')

    expect(store.todos[0].completed).toBe(true)
  })

  it('apaga uma tarefa da lista', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true
    })

    const store = useTodoStore()
    store.todos = [{ id: '1', title: 'Tarefa a apagar', completed: false }]

    await store.deleteTodo('1')

    expect(store.todos).toHaveLength(0)
  })

  it('regista erro quando a chamada à API falha', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false
    })

    const store = useTodoStore()
    await store.fetchTodos()

    expect(store.error).toBe('Erro ao carregar tarefas')
  })
})