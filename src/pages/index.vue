<template>
  <div class="dashboard">
    <h1 class="title">Panel Principal</h1>

    <nav class="links">
      <RouterLink class="btn" :to="{ name: '/ventas/' }">📊 Ir a Ventas</RouterLink>
      <RouterLink class="btn secondary" :to="{ name: '/ventas/[id]', params: { id: 5 } }">
        🧾 Ver Venta N°5
      </RouterLink>
    </nav>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3rem 2rem;
  background-color: #f8fafc;
  min-height: 100vh;
}

.title {
  font-size: 2rem;
  color: #1e293b;
  margin-bottom: 2rem;
  text-align: center;
  font-weight: 600;
}

.links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  background-color: #2563eb;
  color: #fff;
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: 0.3s ease;
}

.btn:hover {
  background-color: #1d4ed8;
}

.btn.secondary {
  background-color: #64748b;
}

.btn.secondary:hover {
  background-color: #475569;
}
</style>
