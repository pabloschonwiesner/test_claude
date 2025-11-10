<template>
  <div class="cliente-form">
    <base-card>
      <template #header>
        <div class="card-header">
          <h2>{{ esNuevo ? 'Nuevo Cliente' : 'Editar Cliente' }}</h2>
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
        label-width="150px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Código" prop="codigo">
              <base-input v-model="formulario.codigo" placeholder="Código del cliente" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Nombre" prop="nombre">
              <base-input v-model="formulario.nombre" placeholder="Nombre del cliente" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="Descripción" prop="descripcion">
          <el-input
            v-model="formulario.descripcion"
            type="textarea"
            :rows="3"
            placeholder="Descripción del cliente"
          />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Industria" prop="industria">
              <base-select
                v-model="formulario.industria"
                :options="industriasOptions"
                placeholder="Seleccione industria"
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Email" prop="email">
              <base-input v-model="formulario.email" placeholder="Email del cliente" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Teléfono" prop="telefono">
              <base-input v-model="formulario.telefono" placeholder="Teléfono" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Sitio Web" prop="sitioWeb">
              <base-input v-model="formulario.sitioWeb" placeholder="www.ejemplo.com" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">Dirección</el-divider>

        <el-form-item label="Dirección" prop="direccion">
          <base-input v-model="formulario.direccion" placeholder="Calle y número" />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="Ciudad" prop="ciudad">
              <base-input v-model="formulario.ciudad" placeholder="Ciudad" />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="Provincia" prop="provincia">
              <base-input v-model="formulario.provincia" placeholder="Provincia" />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="Código Postal" prop="codigoPostal">
              <base-input v-model="formulario.codigoPostal" placeholder="Código postal" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="País" prop="pais">
              <base-input v-model="formulario.pais" placeholder="País" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Estado" prop="activo">
              <el-switch
                v-model="formulario.activo"
                active-text="Activo"
                inactive-text="Inactivo"
              />
            </el-form-item>
          </el-col>
        </el-row>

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
import { ArrowLeft } from '@element-plus/icons-vue'
import { useClientesStore } from '@/stores/clientes'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseForm from '@/components/base/BaseForm.vue'
import type { Cliente } from '@/types'
import type { SelectOption } from '@/components/base/BaseSelect.vue'

const router = useRouter()
const route = useRoute()
const clientesStore = useClientesStore()

const formRef = ref()
const loading = computed(() => clientesStore.loading)

const esNuevo = computed(() => route.params.id === undefined)
const clienteId = computed(() => route.params.id as string)

const formulario = ref({
  codigo: '',
  nombre: '',
  descripcion: '',
  direccion: '',
  ciudad: '',
  provincia: '',
  codigoPostal: '',
  pais: 'Argentina',
  industria: '',
  telefono: '',
  email: '',
  sitioWeb: '',
  activo: true
})

const industriasOptions: SelectOption[] = [
  { label: 'Tecnología', value: 'Tecnología' },
  { label: 'Manufactura', value: 'Manufactura' },
  { label: 'Salud', value: 'Salud' },
  { label: 'Construcción', value: 'Construcción' },
  { label: 'Alimentos', value: 'Alimentos' },
  { label: 'Servicios', value: 'Servicios' },
  { label: 'Retail', value: 'Retail' },
  { label: 'Educación', value: 'Educación' },
  { label: 'Finanzas', value: 'Finanzas' },
  { label: 'Otro', value: 'Otro' }
]

const reglas = {
  codigo: [
    { required: true, message: 'El código es requerido', trigger: 'blur' }
  ],
  nombre: [
    { required: true, message: 'El nombre es requerido', trigger: 'blur' },
    { min: 3, max: 200, message: 'El nombre debe tener entre 3 y 200 caracteres', trigger: 'blur' }
  ],
  descripcion: [
    { required: true, message: 'La descripción es requerida', trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'El email es requerido', trigger: 'blur' },
    { type: 'email', message: 'El email no es válido', trigger: 'blur' }
  ],
  industria: [
    { required: true, message: 'La industria es requerida', trigger: 'change' }
  ],
  direccion: [
    { required: true, message: 'La dirección es requerida', trigger: 'blur' }
  ],
  ciudad: [
    { required: true, message: 'La ciudad es requerida', trigger: 'blur' }
  ],
  provincia: [
    { required: true, message: 'La provincia es requerida', trigger: 'blur' }
  ],
  pais: [
    { required: true, message: 'El país es requerido', trigger: 'blur' }
  ]
}

onMounted(async () => {
  if (!esNuevo.value) {
    await cargarCliente()
  }
})

const cargarCliente = async () => {
  const cliente = await clientesStore.obtenerClientePorId(clienteId.value)
  if (cliente) {
    formulario.value = {
      codigo: cliente.codigo,
      nombre: cliente.nombre,
      descripcion: cliente.descripcion,
      direccion: cliente.direccion,
      ciudad: cliente.ciudad,
      provincia: cliente.provincia,
      codigoPostal: cliente.codigoPostal,
      pais: cliente.pais,
      industria: cliente.industria,
      telefono: cliente.telefono,
      email: cliente.email,
      sitioWeb: cliente.sitioWeb || '',
      activo: cliente.activo
    }
  }
}

const handleGuardar = async () => {
  try {
    const valid = await formRef.value.validate()
    if (!valid) return

    if (esNuevo.value) {
      await clientesStore.crearCliente(formulario.value as any)
      ElMessage.success('Cliente creado correctamente')
    } else {
      await clientesStore.actualizarCliente(clienteId.value, formulario.value)
      ElMessage.success('Cliente actualizado correctamente')
    }

    router.push('/clientes')
  } catch (error) {
    ElMessage.error('Error al guardar el cliente')
  }
}

const handleCancelar = () => {
  router.push('/clientes')
}

const handleVolver = () => {
  router.push('/clientes')
}
</script>

<style scoped>
.cliente-form {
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
</style>
