<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
const newTodoTitle = ref('')

onMounted(() => {
  todoStore.fetchTodos()
})

async function handleAddTodo() {
  if (!newTodoTitle.value.trim()) return
  await todoStore.addTodo(newTodoTitle.value)
  newTodoTitle.value = ''
}
</script>

<template>
  <div class="container">
    <header class="header">
      <h1>Minhas Tarefas</h1>
      <RouterLink to="/profile" class="nav-btn">Ver Perfil</RouterLink>
    </header>

    <form @submit.prevent="handleAddTodo" class="add-form">
      <input
        v-model="newTodoTitle"
        type="text"
        placeholder="Escreve uma nova tarefa..."
        :disabled="todoStore.loading"
      />
      <button type="submit" :disabled="todoStore.loading || !newTodoTitle.trim()">
        Adicionar
      </button>
    </form>

    <div v-if="todoStore.error" class="error-banner">
      {{ todoStore.error }}
    </div>

    <div v-if="todoStore.loading && todoStore.todos.length === 0" class="loading">
      A carregar tarefas...
    </div>

    <ul v-else class="todo-list">
      <li
        v-for="todo in todoStore.todos"
        :key="todo.id"
        :class="{ completed: todo.completed }"
        class="todo-item"
      >
        <label class="todo-label">
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="todoStore.toggleTodo(todo.id)"
          />
          <span>{{ todo.title }}</span>
        </label>
        <button @click="todoStore.deleteTodo(todo.id)" class="delete-btn" title="Remover">
          ✕
        </button>
      </li>
    </ul>

    <p v-if="!todoStore.loading && todoStore.todos.length === 0" class="empty-state">
      Ainda não tens tarefas. Adiciona a primeira acima!
    </p>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  font-family: system-ui, -apple-system, sans-serif;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
.header h1 {
  margin: 0;
  font-size: 1.5rem;
  color: #1e293b;
}
.nav-btn {
  text-decoration: none;
  background: #f1f5f9;
  color: #334155;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 500;
}
.add-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}
.add-form input {
  flex: 1;
  padding: 0.65rem 0.9rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 1rem;
}
.add-form button {
  padding: 0.65rem 1.25rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
.add-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.error-banner {
  background: #fee2e2;
  color: #b91c1c;
  padding: 0.75rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}
.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  border-bottom: 1px solid #f1f5f9;
}
.todo-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  flex: 1;
}
.todo-item.completed span {
  text-decoration: line-through;
  color: #94a3b8;
}
.delete-btn {
  background: transparent;
  border: none;
  color: #ef4444;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
}
.loading,
.empty-state {
  text-align: center;
  color: #64748b;
  padding: 1.5rem 0;
}
</style>