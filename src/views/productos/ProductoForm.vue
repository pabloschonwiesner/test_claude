<template>
  <div class="producto-form">
    <base-card>
      <template #header>
        <div class="card-header">
          <h2>{{ esNuevo ? 'Nuevo Producto' : 'Editar Producto' }}</h2>
          <base-button @click="handleVolver">
            <el-icon><ArrowLeft /></el-icon>
            Volver
          </base-button>
        </div>
      </template>

      <base-form
        ref="formRef"
        :model="formulario"
        :rules="reglas"
        label-width="180px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Cliente" prop="clienteId">
              <base-select
                v-model="formulario.clienteId"
                :options="clientesOptions"
                placeholder="Seleccione cliente"
                filterable
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Código" prop="codigo">
              <base-input v-model="formulario.codigo" placeholder="Código del producto" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">Información del Producto</el-divider>

        <el-form-item label="Nombre" prop="nombre">
          <base-input v-model="formulario.nombre" placeholder="Nombre del producto" />
        </el-form-item>

        <el-form-item label="Descripción" prop="descripcion">
          <el-input
            v-model="formulario.descripcion"
            type="textarea"
            :rows="3"
            placeholder="Descripción del producto"
          />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Tipo" prop="tipo">
              <base-select
                v-model="formulario.tipo"
                :options="tiposOptions"
                placeholder="Seleccione tipo"
              />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="Familia" prop="familia">
              <base-select
                v-model="formulario.familia"
                :options="familiasOptions"
                placeholder="Seleccione familia"
              />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="Unidad de Medida" prop="unidadMedida">
              <base-input v-model="formulario.unidadMedida" placeholder="ej: Kilogramo, Unidad" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">Precio y Moneda</el-divider>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Precio" prop="precio">
              <el-input-number
                v-model="formulario.precio"
                :min="0"
                :precision="2"
                :step="100"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Moneda" prop="moneda">
              <base-select
                v-model="formulario.moneda"
                :options="monedasOptions"
                placeholder="Seleccione moneda"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">Características Físicas</el-divider>

        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Stock" prop="stock">
              <el-input-number
                v-model="formulario.stock"
                :min="0"
                :step="1"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="Peso (kg)" prop="peso">
              <el-input-number
                v-model="formulario.peso"
                :min="0"
                :precision="2"
                :step="0.1"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="Dimensiones" prop="dimensiones">
              <base-input v-model="formulario.dimensiones" placeholder="ej: 10x20x30 cm" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">Especificaciones Técnicas</el-divider>

        <div class="especificaciones-section">
          <div
            v-for="(espec, index) in especificaciones"
            :key="index"
            class="especificacion-item"
          >
            <base-input
              v-model="espec.clave"
              placeholder="Clave"
              style="width: 200px"
            />
            <base-input
              v-model="espec.valor"
              placeholder="Valor"
              style="flex: 1"
            />
            <base-button
              type="danger"
              :icon="Delete"
              circle
              @click="eliminarEspecificacion(index)"
            />
          </div>

          <base-button @click="agregarEspecificacion">
            <el-icon><Plus /></el-icon>
            Agregar Especificación
          </base-button>
        </div>

        <el-divider />

        <el-form-item label="Estado">
          <el-switch
            v-model="formulario.activo"
            active-text="Activo"
            inactive-text="Inactivo"
          />
        </el-form-item>

        <el-divider />

        <el-form-item>
          <base-button type="primary" :loading="loading" @click="handleGuardar">
            Guardar
          </base-button>
          <base-button @click="handleCancelar">
            Cancelar
          </base-button>
        </el-form-item>
      </base-form>
    </base-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Plus, Delete } from '@element-plus/icons-vue'
import { useProductosStore } from '@/stores/productos'
import { useClientesStore } from '@/stores/clientes'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseForm from '@/components/base/BaseForm.vue'
import type { SelectOption } from '@/components/base/BaseSelect.vue'

const router = useRouter()
const route = useRoute()
const productosStore = useProductosStore()
const clientesStore = useClientesStore()

const formRef = ref()
const loading = computed(() => productosStore.loading)

const esNuevo = computed(() => route.params.id === undefined)
const productoId = computed(() => route.params.id as string)

const formulario = ref({
  clienteId: '',
  codigo: '',
  nombre: '',
  tipo: 'PRODUCTO',
  descripcion: '',
  familia: '',
  unidadMedida: '',
  precio: 0,
  moneda: 'ARS',
  stock: 0,
  peso: 0,
  dimensiones: '',
  activo: true
})

const especificaciones = ref<{ clave: string; valor: string }[]>([])

const clientesOptions = computed<SelectOption[]>(() => {
  return clientesStore.clientesActivos.map(c => ({ label: c.nombre, value: c.id }))
})

const tiposOptions: SelectOption[] = [
  { label: 'Producto', value: 'PRODUCTO' },
  { label: 'Servicio', value: 'SERVICIO' },
  { label: 'Suscripción', value: 'SUSCRIPCION' }
]

const familiasOptions: SelectOption[] = [
  { label: 'Software', value: 'Software' },
  { label: 'Hardware', value: 'Hardware' },
  { label: 'Servicios', value: 'Servicios' },
  { label: 'Metales', value: 'Metales' },
  { label: 'Medicamentos', value: 'Medicamentos' },
  { label: 'Alimentos', value: 'Alimentos' },
  { label: 'Electrónica', value: 'Electrónica' },
  { label: 'Construcción', value: 'Construcción' },
  { label: 'Otro', value: 'Otro' }
]

const monedasOptions: SelectOption[] = [
  { label: 'ARS - Peso Argentino', value: 'ARS' },
  { label: 'USD - Dólar Estadounidense', value: 'USD' },
  { label: 'EUR - Euro', value: 'EUR' }
]

const reglas = {
  clienteId: [
    { required: true, message: 'El cliente es requerido', trigger: 'change' }
  ],
  codigo: [
    { required: true, message: 'El código es requerido', trigger: 'blur' }
  ],
  nombre: [
    { required: true, message: 'El nombre es requerido', trigger: 'blur' }
  ],
  tipo: [
    { required: true, message: 'El tipo es requerido', trigger: 'change' }
  ],
  descripcion: [
    { required: true, message: 'La descripción es requerida', trigger: 'blur' }
  ],
  familia: [
    { required: true, message: 'La familia es requerida', trigger: 'change' }
  ],
  unidadMedida: [
    { required: true, message: 'La unidad de medida es requerida', trigger: 'blur' }
  ],
  precio: [
    { required: true, message: 'El precio es requerido', trigger: 'blur' }
  ],
  moneda: [
    { required: true, message: 'La moneda es requerida', trigger: 'change' }
  ]
}

onMounted(async () => {
  await clientesStore.obtenerClientes()
  if (!esNuevo.value) {
    await cargarProducto()
  }
})

const cargarProducto = async () => {
  const producto = await productosStore.obtenerProductoPorId(productoId.value)
  if (producto) {
    formulario.value = {
      clienteId: producto.clienteId,
      codigo: producto.codigo,
      nombre: producto.nombre,
      tipo: producto.tipo,
      descripcion: producto.descripcion,
      familia: producto.familia,
      unidadMedida: producto.unidadMedida,
      precio: producto.precio,
      moneda: producto.moneda,
      stock: producto.stock || 0,
      peso: producto.peso || 0,
      dimensiones: producto.dimensiones || '',
      activo: producto.activo
    }

    // Cargar especificaciones técnicas
    if (producto.especificacionesTecnicas) {
      especificaciones.value = Object.entries(producto.especificacionesTecnicas).map(
        ([clave, valor]) => ({ clave, valor: String(valor) })
      )
    }
  }
}

const agregarEspecificacion = () => {
  especificaciones.value.push({ clave: '', valor: '' })
}

const eliminarEspecificacion = (index: number) => {
  especificaciones.value.splice(index, 1)
}

const handleGuardar = async () => {
  try {
    const valid = await formRef.value.validate()
    if (!valid) return

    // Convertir especificaciones a objeto
    const especificacionesTecnicas: Record<string, any> = {}
    especificaciones.value.forEach(espec => {
      if (espec.clave && espec.valor) {
        especificacionesTecnicas[espec.clave] = espec.valor
      }
    })

    const datos = {
      ...formulario.value,
      especificacionesTecnicas
    }

    if (esNuevo.value) {
      await productosStore.crearProducto(datos as any)
      ElMessage.success('Producto creado correctamente')
    } else {
      await productosStore.actualizarProducto(productoId.value, datos)
      ElMessage.success('Producto actualizado correctamente')
    }

    router.push('/productos')
  } catch (error) {
    ElMessage.error('Error al guardar el producto')
  }
}

const handleCancelar = () => {
  router.push('/productos')
}

const handleVolver = () => {
  router.push('/productos')
}
</script>

<style scoped>
.producto-form {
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

.especificaciones-section {
  padding: 16px;
  background-color: #f9f9f9;
  border-radius: 4px;
  margin-bottom: 20px;
}

.especificacion-item {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  align-items: center;
}
</style>
