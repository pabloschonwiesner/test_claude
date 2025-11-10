import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Producto, FiltrosProducto, Paginacion, RespuestaPaginada } from '@/types'
import { mockProductos } from '@/data/mockData'

export const useProductosStore = defineStore('productos', () => {
  // Estado
  const productos = ref<Producto[]>([...mockProductos])
  const loading = ref(false)
  const filtros = ref<FiltrosProducto>({})
  const paginacion = ref<Paginacion>({
    pagina: 1,
    porPagina: 10,
    total: 0
  })

  // Getters
  const productosActivos = computed(() =>
    productos.value.filter(p => p.activo)
  )

  const tipos = computed(() => {
    return ['SERVICIO', 'PRODUCTO', 'SUSCRIPCION']
  })

  const familias = computed(() => {
    const uniqueFamilias = new Set(productos.value.map(p => p.familia))
    return Array.from(uniqueFamilias).sort()
  })

  const productosPorCliente = computed(() => {
    return (clienteId: string) => productos.value.filter(p => p.clienteId === clienteId)
  })

  // Actions
  const obtenerProductos = async (
    filtrosParam?: FiltrosProducto,
    paginaParam?: number,
    porPaginaParam?: number
  ): Promise<RespuestaPaginada<Producto>> => {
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

      let resultados = [...productos.value]

      if (filtros.value.busqueda) {
        const busqueda = filtros.value.busqueda.toLowerCase()
        resultados = resultados.filter(p =>
          p.nombre.toLowerCase().includes(busqueda) ||
          p.codigo.toLowerCase().includes(busqueda) ||
          p.descripcion.toLowerCase().includes(busqueda)
        )
      }

      if (filtros.value.clienteId) {
        resultados = resultados.filter(p => p.clienteId === filtros.value.clienteId)
      }

      if (filtros.value.tipo) {
        resultados = resultados.filter(p => p.tipo === filtros.value.tipo)
      }

      if (filtros.value.familia) {
        resultados = resultados.filter(p => p.familia === filtros.value.familia)
      }

      if (filtros.value.activo !== undefined) {
        resultados = resultados.filter(p => p.activo === filtros.value.activo)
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

  const obtenerProductoPorId = async (id: string): Promise<Producto | null> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return productos.value.find(p => p.id === id) || null
    } finally {
      loading.value = false
    }
  }

  const crearProducto = async (producto: Omit<Producto, 'id' | 'creadoPor' | 'fechaCreacion'>): Promise<Producto> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const nuevoProducto: Producto = {
        ...producto,
        id: Date.now().toString(),
        creadoPor: 'usuario_actual',
        fechaCreacion: new Date()
      }

      productos.value.unshift(nuevoProducto)
      return nuevoProducto
    } finally {
      loading.value = false
    }
  }

  const actualizarProducto = async (id: string, datos: Partial<Producto>): Promise<Producto> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = productos.value.findIndex(p => p.id === id)
      if (index === -1) {
        throw new Error('Producto no encontrado')
      }

      const productoActualizado: Producto = {
        ...productos.value[index],
        ...datos,
        modificadoPor: 'usuario_actual',
        fechaModificacion: new Date()
      }

      productos.value[index] = productoActualizado
      return productoActualizado
    } finally {
      loading.value = false
    }
  }

  const eliminarProducto = async (id: string): Promise<void> => {
    loading.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = productos.value.findIndex(p => p.id === id)
      if (index !== -1) {
        productos.value.splice(index, 1)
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
    productos,
    loading,
    filtros,
    paginacion,
    productosActivos,
    tipos,
    familias,
    productosPorCliente,
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    resetFiltros
  }
})
