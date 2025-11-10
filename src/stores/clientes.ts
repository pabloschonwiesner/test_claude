import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Cliente, FiltrosCliente, Paginacion, RespuestaPaginada } from '@/types'
import { mockClientes } from '@/data/mockData'

export const useClientesStore = defineStore('clientes', () => {
  // Estado
  const clientes = ref<Cliente[]>([...mockClientes])
  const loading = ref(false)
  const filtros = ref<FiltrosCliente>({})
  const paginacion = ref<Paginacion>({
    pagina: 1,
    porPagina: 10,
    total: 0
  })

  // Getters
  const clientesActivos = computed(() =>
    clientes.value.filter(c => c.activo)
  )

  const industrias = computed(() => {
    const uniqueIndustrias = new Set(clientes.value.map(c => c.industria))
    return Array.from(uniqueIndustrias).sort()
  })

  // Actions
  const obtenerClientes = async (
    filtrosParam?: FiltrosCliente,
    paginaParam?: number,
    porPaginaParam?: number
  ): Promise<RespuestaPaginada<Cliente>> => {
    loading.value = true

    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 500))

      // Actualizar filtros y paginación
      if (filtrosParam !== undefined) {
        filtros.value = { ...filtrosParam }
      }
      if (paginaParam !== undefined) {
        paginacion.value.pagina = paginaParam
      }
      if (porPaginaParam !== undefined) {
        paginacion.value.porPagina = porPaginaParam
      }

      // Filtrar datos
      let resultados = [...clientes.value]

      if (filtros.value.busqueda) {
        const busqueda = filtros.value.busqueda.toLowerCase()
        resultados = resultados.filter(c =>
          c.nombre.toLowerCase().includes(busqueda) ||
          c.codigo.toLowerCase().includes(busqueda) ||
          c.email.toLowerCase().includes(busqueda)
        )
      }

      if (filtros.value.industria) {
        resultados = resultados.filter(c => c.industria === filtros.value.industria)
      }

      if (filtros.value.activo !== undefined) {
        resultados = resultados.filter(c => c.activo === filtros.value.activo)
      }

      // Paginación
      const total = resultados.length
      paginacion.value.total = total

      const inicio = (paginacion.value.pagina - 1) * paginacion.value.porPagina
      const fin = inicio + paginacion.value.porPagina
      const datos = resultados.slice(inicio, fin)

      return {
        datos,
        paginacion: { ...paginacion.value }
      }
    } finally {
      loading.value = false
    }
  }

  const obtenerClientePorId = async (id: string): Promise<Cliente | null> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return clientes.value.find(c => c.id === id) || null
    } finally {
      loading.value = false
    }
  }

  const crearCliente = async (cliente: Omit<Cliente, 'id' | 'creadoPor' | 'fechaCreacion'>): Promise<Cliente> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const nuevoCliente: Cliente = {
        ...cliente,
        id: Date.now().toString(),
        creadoPor: 'usuario_actual',
        fechaCreacion: new Date()
      }

      clientes.value.unshift(nuevoCliente)
      return nuevoCliente
    } finally {
      loading.value = false
    }
  }

  const actualizarCliente = async (id: string, datos: Partial<Cliente>): Promise<Cliente> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = clientes.value.findIndex(c => c.id === id)
      if (index === -1) {
        throw new Error('Cliente no encontrado')
      }

      const clienteActualizado: Cliente = {
        ...clientes.value[index],
        ...datos,
        modificadoPor: 'usuario_actual',
        fechaModificacion: new Date()
      }

      clientes.value[index] = clienteActualizado
      return clienteActualizado
    } finally {
      loading.value = false
    }
  }

  const eliminarCliente = async (id: string): Promise<void> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = clientes.value.findIndex(c => c.id === id)
      if (index !== -1) {
        clientes.value.splice(index, 1)
      }
    } finally {
      loading.value = false
    }
  }

  const resetFiltros = () => {
    filtros.value = {}
    paginacion.value.pagina = 1
  }

  return {
    // Estado
    clientes,
    loading,
    filtros,
    paginacion,
    // Getters
    clientesActivos,
    industrias,
    // Actions
    obtenerClientes,
    obtenerClientePorId,
    crearCliente,
    actualizarCliente,
    eliminarCliente,
    resetFiltros
  }
})
