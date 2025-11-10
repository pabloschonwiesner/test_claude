<template>
  <div class="contactos-list">
    <base-card>
      <template #header>
        <div class="card-header">
          <h2>Contactos</h2>
          <base-button type="primary" :icon="Plus" @click="handleNuevo">
            Nuevo Contacto
          </base-button>
        </div>
      </template>

      <!-- Filtros -->
      <div class="filtros">
        <base-input
          v-model="filtrosLocal.busqueda"
          placeholder="Buscar por nombre, apellido, email..."
          :prefix-icon="Search"
          clearable
          style="width: 300px"
          @change="handleFiltrar"
        />

        <base-select
          v-model="filtrosLocal.clienteId"
          :options="clientesOptions"
          placeholder="Cliente"
          filterable
          style="width: 250px"
          @change="handleFiltrar"
        />

        <base-select
          v-model="filtrosLocal.departamento"
          :options="departamentosOptions"
          placeholder="Departamento"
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
        :data="contactos"
        :loading="loading"
        :pagination="paginacion"
        @page-change="handlePageChange"
        @size-change="handleSizeChange"
      >
        <el-table-column prop="apellido" label="Apellido" width="150" />
        <el-table-column prop="nombre" label="Nombre" width="150" />
        <el-table-column label="Cliente" min-width="200">
          <template #default="{ row }">
            {{ obtenerNombreCliente(row.clienteId) }}
          </template>
        </el-table-column>
        <el-table-column prop="cargo" label="Cargo" min-width="180" />
        <el-table-column prop="departamento" label="Departamento" width="150" />
        <el-table-column prop="email" label="Email" min-width="200" />
        <el-table-column prop="telefono" label="Teléfono" width="150" />
        <el-table-column prop="esContactoPrincipal" label="Principal" width="100">
          <template #default="{ row }">
            <el-icon v-if="row.esContactoPrincipal" color="#67c23a" :size="20">
              <CircleCheck />
            </el-icon>
          </template>
        </el-table-column>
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
import { Plus, Search, Edit, Delete, CircleCheck } from '@element-plus/icons-vue'
import { useContactosStore } from '@/stores/contactos'
import { useClientesStore } from '@/stores/clientes'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseTable from '@/components/base/BaseTable.vue'
import type { FiltrosContacto } from '@/types'
import type { SelectOption } from '@/components/base/BaseSelect.vue'

const router = useRouter()
const contactosStore = useContactosStore()
const clientesStore = useClientesStore()

const contactos = ref<any[]>([])
const loading = computed(() => contactosStore.loading)
const paginacion = computed(() => contactosStore.paginacion)

const filtrosLocal = ref<FiltrosContacto>({
  busqueda: '',
  clienteId: undefined,
  departamento: undefined,
  activo: undefined
})

const clientesOptions = computed<SelectOption[]>(() => {
  return [
    { label: 'Todos los clientes', value: undefined },
    ...clientesStore.clientesActivos.map(c => ({ label: c.nombre, value: c.id }))
  ]
})

const departamentosOptions = computed<SelectOption[]>(() => {
  return [
    { label: 'Todos', value: undefined },
    ...contactosStore.departamentos.map(d => ({ label: d, value: d }))
  ]
})

const estadoOptions: SelectOption[] = [
  { label: 'Todos', value: undefined },
  { label: 'Activo', value: true },
  { label: 'Inactivo', value: false }
]

onMounted(() => {
  clientesStore.obtenerClientes()
  cargarContactos()
})

const cargarContactos = async () => {
  const respuesta = await contactosStore.obtenerContactos(
    filtrosLocal.value,
    paginacion.value.pagina,
    paginacion.value.porPagina
  )
  contactos.value = respuesta.datos
}

const obtenerNombreCliente = (clienteId: string) => {
  const cliente = clientesStore.clientes.find(c => c.id === clienteId)
  return cliente?.nombre || 'N/A'
}

const handleFiltrar = () => {
  contactosStore.paginacion.pagina = 1
  cargarContactos()
}

const handleLimpiar = () => {
  filtrosLocal.value = {
    busqueda: '',
    clienteId: undefined,
    departamento: undefined,
    activo: undefined
  }
  contactosStore.resetFiltros()
  cargarContactos()
}

const handlePageChange = (pagina: number) => {
  contactosStore.paginacion.pagina = pagina
  cargarContactos()
}

const handleSizeChange = (porPagina: number) => {
  contactosStore.paginacion.porPagina = porPagina
  contactosStore.paginacion.pagina = 1
  cargarContactos()
}

const handleNuevo = () => {
  router.push('/contactos/nuevo')
}

const handleEditar = (id: string) => {
  router.push(`/contactos/editar/${id}`)
}

const handleEliminar = async (id: string) => {
  try {
    await ElMessageBox.confirm(
      '¿Está seguro de eliminar este contacto?',
      'Confirmar eliminación',
      {
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        type: 'warning'
      }
    )

    await contactosStore.eliminarContacto(id)
    ElMessage.success('Contacto eliminado correctamente')
    cargarContactos()
  } catch (error) {
    // Usuario canceló
  }
}
</script>

<style scoped>
.contactos-list {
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
