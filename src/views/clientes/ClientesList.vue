<template>
  <div class="clientes-list">
    <base-card>
      <template #header>
        <div class="card-header">
          <h2>Clientes</h2>
          <base-button type="primary" :icon="Plus" @click="handleNuevo">
            Nuevo Cliente
          </base-button>
        </div>
      </template>

      <!-- Filtros -->
      <div class="filtros">
        <base-input
          v-model="filtrosLocal.busqueda"
          placeholder="Buscar por nombre, código o email..."
          :prefix-icon="Search"
          clearable
          style="width: 300px"
          @change="handleFiltrar"
        />

        <base-select
          v-model="filtrosLocal.industria"
          :options="industriasOptions"
          placeholder="Industria"
          style="width: 200px"
          @change="handleFiltrar"
        />

        <base-select
          v-model="filtrosLocal.activo"
          :options="estadoOptions"
          placeholder="Estado"
          style="width: 150px"
          @change="handleFiltrar"
        />

        <base-button @click="handleLimpiar">
          Limpiar Filtros
        </base-button>
      </div>

      <!-- Tabla -->
      <base-table
        :data="clientes"
        :loading="loading"
        :pagination="paginacion"
        @page-change="handlePageChange"
        @size-change="handleSizeChange"
      >
        <el-table-column prop="codigo" label="Código" width="120" />
        <el-table-column prop="nombre" label="Nombre" min-width="200" />
        <el-table-column prop="industria" label="Industria" width="150" />
        <el-table-column prop="ciudad" label="Ciudad" width="150" />
        <el-table-column prop="email" label="Email" min-width="200" />
        <el-table-column prop="telefono" label="Teléfono" width="150" />
        <el-table-column prop="activo" label="Estado" width="100">
          <template #default="{ row }">
            <el-tag :type="row.activo ? 'success' : 'danger'">
              {{ row.activo ? 'Activo' : 'Inactivo' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="Acciones" width="150" fixed="right">
          <template #default="{ row }">
            <base-button
              type="primary"
              size="small"
              :icon="Edit"
              circle
              @click="handleEditar(row.id)"
            />
            <base-button
              type="danger"
              size="small"
              :icon="Delete"
              circle
              @click="handleEliminar(row.id)"
            />
          </template>
        </el-table-column>
      </base-table>
    </base-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search, Edit, Delete } from '@element-plus/icons-vue'
import { useClientesStore } from '@/stores/clientes'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseTable from '@/components/base/BaseTable.vue'
import type { FiltrosCliente } from '@/types'
import type { SelectOption } from '@/components/base/BaseSelect.vue'

const router = useRouter()
const clientesStore = useClientesStore()

const clientes = ref<any[]>([])
const loading = computed(() => clientesStore.loading)
const paginacion = computed(() => clientesStore.paginacion)

const filtrosLocal = ref<FiltrosCliente>({
  busqueda: '',
  industria: undefined,
  activo: undefined
})

const industriasOptions = computed<SelectOption[]>(() => {
  return [
    { label: 'Todas', value: undefined },
    ...clientesStore.industrias.map(i => ({ label: i, value: i }))
  ]
})

const estadoOptions: SelectOption[] = [
  { label: 'Todos', value: undefined },
  { label: 'Activo', value: true },
  { label: 'Inactivo', value: false }
]

onMounted(() => {
  cargarClientes()
})

const cargarClientes = async () => {
  const respuesta = await clientesStore.obtenerClientes(
    filtrosLocal.value,
    paginacion.value.pagina,
    paginacion.value.porPagina
  )
  clientes.value = respuesta.datos
}

const handleFiltrar = () => {
  clientesStore.paginacion.pagina = 1
  cargarClientes()
}

const handleLimpiar = () => {
  filtrosLocal.value = {
    busqueda: '',
    industria: undefined,
    activo: undefined
  }
  clientesStore.resetFiltros()
  cargarClientes()
}

const handlePageChange = (pagina: number) => {
  clientesStore.paginacion.pagina = pagina
  cargarClientes()
}

const handleSizeChange = (porPagina: number) => {
  clientesStore.paginacion.porPagina = porPagina
  clientesStore.paginacion.pagina = 1
  cargarClientes()
}

const handleNuevo = () => {
  router.push('/clientes/nuevo')
}

const handleEditar = (id: string) => {
  router.push(`/clientes/editar/${id}`)
}

const handleEliminar = async (id: string) => {
  try {
    await ElMessageBox.confirm(
      '¿Está seguro de eliminar este cliente?',
      'Confirmar eliminación',
      {
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        type: 'warning'
      }
    )

    await clientesStore.eliminarCliente(id)
    ElMessage.success('Cliente eliminado correctamente')
    cargarClientes()
  } catch (error) {
    // Usuario canceló
  }
}
</script>

<style scoped>
.clientes-list {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.filtros {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
</style>
