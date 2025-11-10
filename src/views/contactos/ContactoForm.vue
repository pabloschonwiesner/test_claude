<template>
  <div class="contacto-form">
    <base-card>
      <template #header>
        <div class="card-header">
          <h2>{{ esNuevo ? 'Nuevo Contacto' : 'Editar Contacto' }}</h2>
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
        </el-row>

        <el-divider content-position="left">Información Personal</el-divider>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Nombre" prop="nombre">
              <base-input v-model="formulario.nombre" placeholder="Nombre" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Apellido" prop="apellido">
              <base-input v-model="formulario.apellido" placeholder="Apellido" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Cargo" prop="cargo">
              <base-input v-model="formulario.cargo" placeholder="Cargo" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Departamento" prop="departamento">
              <base-select
                v-model="formulario.departamento"
                :options="departamentosOptions"
                placeholder="Seleccione departamento"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">Contacto</el-divider>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Email" prop="email">
              <base-input v-model="formulario.email" placeholder="email@ejemplo.com" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Teléfono" prop="telefono">
              <base-input v-model="formulario.telefono" placeholder="+54 11 1234-5678" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Celular" prop="celular">
              <base-input v-model="formulario.celular" placeholder="+54 9 11 1234-5678" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider />

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Contacto Principal">
              <el-switch
                v-model="formulario.esContactoPrincipal"
                active-text="Sí"
                inactive-text="No"
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Estado">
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
import { useContactosStore } from '@/stores/contactos'
import { useClientesStore } from '@/stores/clientes'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseForm from '@/components/base/BaseForm.vue'
import type { SelectOption } from '@/components/base/BaseSelect.vue'

const router = useRouter()
const route = useRoute()
const contactosStore = useContactosStore()
const clientesStore = useClientesStore()

const formRef = ref()
const loading = computed(() => contactosStore.loading)

const esNuevo = computed(() => route.params.id === undefined)
const contactoId = computed(() => route.params.id as string)

const formulario = ref({
  clienteId: '',
  nombre: '',
  apellido: '',
  cargo: '',
  email: '',
  telefono: '',
  celular: '',
  departamento: '',
  esContactoPrincipal: false,
  activo: true
})

const clientesOptions = computed<SelectOption[]>(() => {
  return clientesStore.clientesActivos.map(c => ({ label: c.nombre, value: c.id }))
})

const departamentosOptions: SelectOption[] = [
  { label: 'Ventas', value: 'Ventas' },
  { label: 'Compras', value: 'Compras' },
  { label: 'TI', value: 'TI' },
  { label: 'Producción', value: 'Producción' },
  { label: 'Proyectos', value: 'Proyectos' },
  { label: 'Administración', value: 'Administración' },
  { label: 'RRHH', value: 'RRHH' },
  { label: 'Marketing', value: 'Marketing' },
  { label: 'Finanzas', value: 'Finanzas' },
  { label: 'Otro', value: 'Otro' }
]

const reglas = {
  clienteId: [
    { required: true, message: 'El cliente es requerido', trigger: 'change' }
  ],
  nombre: [
    { required: true, message: 'El nombre es requerido', trigger: 'blur' }
  ],
  apellido: [
    { required: true, message: 'El apellido es requerido', trigger: 'blur' }
  ],
  cargo: [
    { required: true, message: 'El cargo es requerido', trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'El email es requerido', trigger: 'blur' },
    { type: 'email', message: 'El email no es válido', trigger: 'blur' }
  ],
  telefono: [
    { required: true, message: 'El teléfono es requerido', trigger: 'blur' }
  ],
  departamento: [
    { required: true, message: 'El departamento es requerido', trigger: 'change' }
  ]
}

onMounted(async () => {
  await clientesStore.obtenerClientes()
  if (!esNuevo.value) {
    await cargarContacto()
  }
})

const cargarContacto = async () => {
  const contacto = await contactosStore.obtenerContactoPorId(contactoId.value)
  if (contacto) {
    formulario.value = {
      clienteId: contacto.clienteId,
      nombre: contacto.nombre,
      apellido: contacto.apellido,
      cargo: contacto.cargo,
      email: contacto.email,
      telefono: contacto.telefono,
      celular: contacto.celular || '',
      departamento: contacto.departamento,
      esContactoPrincipal: contacto.esContactoPrincipal,
      activo: contacto.activo
    }
  }
}

const handleGuardar = async () => {
  try {
    const valid = await formRef.value.validate()
    if (!valid) return

    if (esNuevo.value) {
      await contactosStore.crearContacto(formulario.value as any)
      ElMessage.success('Contacto creado correctamente')
    } else {
      await contactosStore.actualizarContacto(contactoId.value, formulario.value)
      ElMessage.success('Contacto actualizado correctamente')
    }

    router.push('/contactos')
  } catch (error) {
    ElMessage.error('Error al guardar el contacto')
  }
}

const handleCancelar = () => {
  router.push('/contactos')
}

const handleVolver = () => {
  router.push('/contactos')
}
</script>

<style scoped>
.contacto-form {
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
