<template>
  <div class="productos-list">
    <base-card>
      <template #header>
        <div class="card-header">
          <h2>Productos</h2>
          <base-button type="primary" :icon="Plus" @click="handleNuevo">
            Nuevo Producto
          </base-button>
        </div>
      </template>

      <!-- Filtros -->
      <div class="filtros">
        <base-input
          v-model="filtrosLocal.busqueda"
          placeholder="Buscar por código, nombre, descripción..."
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
          v-model="filtrosLocal.tipo"
          :options="tiposOptions"
          placeholder="Tipo"
          style="width: 180px"
          @change="handleFiltrar"
        />

        <base-select
          v-model="filtrosLocal.familia"
          :options="familiasOptions"
          placeholder="Familia"
          style="width: 180px"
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
        :data="productos"
        :loading="loading"
        :pagination="paginacion"
        @page-change="handlePageChange"
        @size-change="handleSizeChange"
      >
        <el-table-column prop="codigo" label="Código" width="120" />
        <el-table-column prop="nombre" label="Nombre" min-width="200" />
        <el-table-column label="Cliente" min-width="180">
          <template #default="{ row }">
            {{ obtenerNombreCliente(row.clienteId) }}
          </template>
        </el-table-column>
        <el-table-column prop="tipo" label="Tipo" width="140">
          <template #default="{ row }">
            <el-tag :type="getTipoTagType(row.tipo)">
              {{ row.tipo }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="familia" label="Familia" width="150" />
        <el-table-column prop="unidadMedida" label="Unidad" width="120" />
        <el-table-column prop="precio" label="Precio" width="120" align="right">
          <template #default="{ row }">
            {{ formatearPrecio(row.precio, row.moneda) }}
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
import { Plus, Search, Edit, Delete } from '@element-plus/icons-vue'
import { useProductosStore } from '@/stores/productos'
import { useClientesStore } from '@/stores/clientes'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseTable from '@/components/base/BaseTable.vue'
import type { FiltrosProducto } from '@/types'
import type { SelectOption } from '@/components/base/BaseSelect.vue'

const router = useRouter()
const productosStore = useProductosStore()
const clientesStore = useClientesStore()

const productos = ref<any[]>([])
const loading = computed(() => productosStore.loading)
const paginacion = computed(() => productosStore.paginacion)

const filtrosLocal = ref<FiltrosProducto>({
  busqueda: '',
  clienteId: undefined,
  tipo: undefined,
  familia: undefined,
  activo: undefined
})

const clientesOptions = computed<SelectOption[]>(() => {
  return [
    { label: 'Todos los clientes', value: undefined },
    ...clientesStore.clientesActivos.map(c => ({ label: c.nombre, value: c.id }))
  ]
})

const tiposOptions = computed<SelectOption[]>(() => {
  return [
    { label: 'Todos', value: undefined },
    ...productosStore.tipos.map(t => ({ label: t, value: t }))
  ]
})

const familiasOptions = computed<SelectOption[]>(() => {
  return [
    { label: 'Todas', value: undefined },
    ...productosStore.familias.map(f => ({ label: f, value: f }))
  ]
})

const estadoOptions: SelectOption[] = [
  { label: 'Todos', value: undefined },
  { label: 'Activo', value: true },
  { label: 'Inactivo', value: false }
]

onMounted(() => {
  clientesStore.obtenerClientes()
  cargarProductos()
})

const cargarProductos = async () => {
  const respuesta = await productosStore.obtenerProductos(
    filtrosLocal.value,
    paginacion.value.pagina,
    paginacion.value.porPagina
  )
  productos.value = respuesta.datos
}

const obtenerNombreCliente = (clienteId: string) => {
  const cliente = clientesStore.clientes.find(c => c.id === clienteId)
  return cliente?.nombre || 'N/A'
}

const formatearPrecio = (precio: number, moneda: string) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: moneda
  }).format(precio)
}

const getTipoTagType = (tipo: string) => {
  const tipos: Record<string, any> = {
    SERVICIO: 'warning',
    PRODUCTO: 'success',
    SUSCRIPCION: 'info'
  }
  return tipos[tipo] || 'info'
}

const handleFiltrar = () => {
  productosStore.paginacion.pagina = 1
  cargarProductos()
}

const handleLimpiar = () => {
  filtrosLocal.value = {
    busqueda: '',
    clienteId: undefined,
    tipo: undefined,
    familia: undefined,
    activo: undefined
  }
  productosStore.resetFiltros()
  cargarProductos()
}

const handlePageChange = (pagina: number) => {
  productosStore.paginacion.pagina = pagina
  cargarProductos()
}

const handleSizeChange = (porPagina: number) => {
  productosStore.paginacion.porPagina = porPagina
  productosStore.paginacion.pagina = 1
  cargarProductos()
}

const handleNuevo = () => {
  router.push('/productos/nuevo')
}

const handleEditar = (id: string) => {
  router.push(`/productos/editar/${id}`)
}

const handleEliminar = async (id: string) => {
  try {
    await ElMessageBox.confirm(
      '¿Está seguro de eliminar este producto?',
      'Confirmar eliminación',
      {
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        type: 'warning'
      }
    )

    await productosStore.eliminarProducto(id)
    ElMessage.success('Producto eliminado correctamente')
    cargarProductos()
  } catch (error) {
    // Usuario canceló
  }
}
</script>

<style scoped>
.productos-list {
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
