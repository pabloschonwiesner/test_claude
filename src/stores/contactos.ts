import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Contacto, FiltrosContacto, Paginacion, RespuestaPaginada } from '@/types'
import { mockContactos } from '@/data/mockData'

export const useContactosStore = defineStore('contactos', () => {
  // Estado
  const contactos = ref<Contacto[]>([...mockContactos])
  const loading = ref(false)
  const filtros = ref<FiltrosContacto>({})
  const paginacion = ref<Paginacion>({
    pagina: 1,
    porPagina: 10,
    total: 0
  })

  // Getters
  const contactosActivos = computed(() =>
    contactos.value.filter(c => c.activo)
  )

  const departamentos = computed(() => {
    const uniqueDepartamentos = new Set(contactos.value.map(c => c.departamento))
    return Array.from(uniqueDepartamentos).sort()
  })

  const contactosPorCliente = computed(() => {
    return (clienteId: string) => contactos.value.filter(c => c.clienteId === clienteId)
  })

  // Actions
  const obtenerContactos = async (
    filtrosParam?: FiltrosContacto,
    paginaParam?: number,
    porPaginaParam?: number
  ): Promise<RespuestaPaginada<Contacto>> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      if (filtrosParam !== undefined) {
        filtros.value = { ...filtrosParam }
      }
      if (paginaParam !== undefined) {
        paginacion.value.pagina = paginaParam
      }
      if (porPaginaParam !== undefined) {
        paginacion.value.porPagina = porPaginaParam
      }

      let resultados = [...contactos.value]

      if (filtros.value.busqueda) {
        const busqueda = filtros.value.busqueda.toLowerCase()
        resultados = resultados.filter(c =>
          c.nombre.toLowerCase().includes(busqueda) ||
          c.apellido.toLowerCase().includes(busqueda) ||
          c.email.toLowerCase().includes(busqueda) ||
          c.cargo.toLowerCase().includes(busqueda)
        )
      }

      if (filtros.value.clienteId) {
        resultados = resultados.filter(c => c.clienteId === filtros.value.clienteId)
      }

      if (filtros.value.departamento) {
        resultados = resultados.filter(c => c.departamento === filtros.value.departamento)
      }

      if (filtros.value.activo !== undefined) {
        resultados = resultados.filter(c => c.activo === filtros.value.activo)
      }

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

  const obtenerContactoPorId = async (id: string): Promise<Contacto | null> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return contactos.value.find(c => c.id === id) || null
    } finally {
      loading.value = false
    }
  }

  const crearContacto = async (contacto: Omit<Contacto, 'id' | 'creadoPor' | 'fechaCreacion'>): Promise<Contacto> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const nuevoContacto: Contacto = {
        ...contacto,
        id: Date.now().toString(),
        creadoPor: 'usuario_actual',
        fechaCreacion: new Date()
      }

      contactos.value.unshift(nuevoContacto)
      return nuevoContacto
    } finally {
      loading.value = false
    }
  }

  const actualizarContacto = async (id: string, datos: Partial<Contacto>): Promise<Contacto> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = contactos.value.findIndex(c => c.id === id)
      if (index === -1) {
        throw new Error('Contacto no encontrado')
      }

      const contactoActualizado: Contacto = {
        ...contactos.value[index],
        ...datos,
        modificadoPor: 'usuario_actual',
        fechaModificacion: new Date()
      }

      contactos.value[index] = contactoActualizado
      return contactoActualizado
    } finally {
      loading.value = false
    }
  }

  const eliminarContacto = async (id: string): Promise<void> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = contactos.value.findIndex(c => c.id === id)
      if (index !== -1) {
        contactos.value.splice(index, 1)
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
    contactos,
    loading,
    filtros,
    paginacion,
    contactosActivos,
    departamentos,
    contactosPorCliente,
    obtenerContactos,
    obtenerContactoPorId,
    crearContacto,
    actualizarContacto,
    eliminarContacto,
    resetFiltros
  }
})
