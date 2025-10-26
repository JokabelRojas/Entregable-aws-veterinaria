<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div>
    <h1>Venta número {{ route.params.id }}</h1>

    <div v-if="venta">
      <p><strong>Cliente:</strong> {{ venta.cliente }}</p>
      <p><strong>Productos:</strong> {{ venta.productos.join(', ') }}</p>
      <p><strong>Fecha:</strong> {{ venta.fecha }}</p>
    </div>

    <p v-else-if="loading">Cargando venta...</p>
    <p v-else>No se encontró la venta solicitada.</p>

    <RouterLink to="/">Ir al dashboard</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { supabase } from '@/lib/supabaseClient';

const route = useRoute();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const venta = ref<any>(null);
const loading = ref(true);

onMounted(async () => {
  try {
    const id = route.params.id;
    const { data, error } = await supabase
      .from('ventas')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('❌ Error al cargar la venta:', error.message);
    } else {
      venta.value = data;
    }
  } catch (err) {
    console.error('⚠️ Error inesperado:', err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
h1 {
  margin-bottom: 1rem;
}
</style>
