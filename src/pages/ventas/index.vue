<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="ventas">
    <header class="header">
      <h1>Gestión de Ventas</h1>
      <RouterLink class="back-link" to="/">⬅ Volver al Dashboard</RouterLink>
    </header>

    <div v-if="loading" class="status loading">⏳ Cargando ventas...</div>
    <div v-else-if="ventas.length === 0" class="status empty">⚠️ No hay ventas registradas.</div>

    <ul v-else class="ventas-list">
      <li v-for="venta in ventas" :key="venta.id" class="venta-card">
        <p><strong>ID:</strong> {{ venta.id }}</p>
        <p><strong>Cliente:</strong> {{ venta.cliente }}</p>
        <p><strong>Productos:</strong> {{ venta.productos.join(', ') }}</p>
        <p><strong>Fecha:</strong> {{ venta.fecha }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { supabase } from '@/lib/supabaseClient';
import { ref, onMounted } from 'vue';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ventas = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { data, error } = await supabase.from('ventas').select('*');

    if (error) {
      console.error('❌ Error al cargar ventas:', error.message);
    } else {
      ventas.value = data ?? [];
    }
  } catch (err) {
    console.error('⚠️ Error inesperado:', err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.ventas {
  padding: 2rem;
  background: #f9fafb;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 1.8rem;
  color: #1e293b;
}

.back-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;
  transition: 0.3s;
}

.back-link:hover {
  text-decoration: underline;
}

.status {
  font-size: 1.1rem;
  text-align: center;
  margin-top: 2rem;
  color: #475569;
}

.status.loading {
  color: #0ea5e9;
}

.status.empty {
  color: #ef4444;
}

.ventas-list {
  list-style: none;
  padding: 0;
  margin-top: 1rem;
  display: grid;
  gap: 1rem;
}

.venta-card {
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  padding: 1rem;
  transition: transform 0.2s ease;
}

.venta-card:hover {
  transform: scale(1.02);
}

.venta-card p {
  margin: 0.25rem 0;
  color: #334155;
}
</style>
