<script setup lang="ts">
import { onMounted } from 'vue'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()

const user = {
  name: 'Aluno Vue.js',
  role: 'Desenvolvedor em Formação',
  email: 'aluno@exemplo.com'
}

onMounted(() => {
  if (todoStore.todos.length === 0) {
    todoStore.fetchTodos()
  }
})
</script>

<template>
  <div class="profile-container">
    <header class="header">
      <h1>Perfil do Utilizador</h1>
      <RouterLink to="/" class="back-btn">← Voltar às Tarefas</RouterLink>
    </header>

    <div class="user-card">
      <div class="avatar">{{ user.name.charAt(0) }}</div>
      <div>
        <h2>{{ user.name }}</h2>
        <p class="role">{{ user.role }}</p>
        <p class="email">{{ user.email }}</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-box">
        <span class="stat-value">{{ todoStore.totalTodos }}</span>
        <span class="stat-label">Total de Tarefas</span>
      </div>
      <div class="stat-box">
        <span class="stat-value completed">{{ todoStore.completedTodos }}</span>
        <span class="stat-label">Concluídas</span>
      </div>
      <div class="stat-box">
        <span class="stat-value pending">
          {{ todoStore.totalTodos - todoStore.completedTodos }}
        </span>
        <span class="stat-label">Pendentes</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-container {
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
.back-btn {
  text-decoration: none;
  background: #f1f5f9;
  color: #334155;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 500;
}
.user-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: #f8fafc;
  border-radius: 10px;
  margin-bottom: 1.5rem;
}
.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #42b883;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}
.user-card h2 {
  margin: 0 0 0.25rem;
  font-size: 1.2rem;
  color: #0f172a;
}
.role,
.email {
  margin: 0;
  color: #64748b;
  font-size: 0.9rem;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.stat-box {
  background: #f8fafc;
  padding: 1rem;
  border-radius: 10px;
  text-align: center;
}
.stat-value {
  display: block;
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
}
.stat-value.completed {
  color: #42b883;
}
.stat-value.pending {
  color: #f59e0b;
}
.stat-label {
  font-size: 0.85rem;
  color: #64748b;
}
</style>