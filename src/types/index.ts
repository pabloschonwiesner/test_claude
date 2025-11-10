// Tipos base para auditoría
export interface AuditFields {
  creadoPor: string
  fechaCreacion: Date
  modificadoPor?: string
  fechaModificacion?: Date
}

// Cliente
export interface Cliente extends AuditFields {
  id: string
  codigo: string
  nombre: string
  descripcion: string
  direccion: string
  ciudad: string
  provincia: string
  codigoPostal: string
  pais: string
  industria: string
  telefono: string
  email: string
  sitioWeb?: string
  activo: boolean
}

// Contacto
export interface Contacto extends AuditFields {
  id: string
  clienteId: string
  nombre: string
  apellido: string
  cargo: string
  email: string
  telefono: string
  celular?: string
  departamento: string
  esContactoPrincipal: boolean
  activo: boolean
}

// Producto
export interface Producto extends AuditFields {
  id: string
  clienteId: string
  codigo: string
  nombre: string
  tipo: 'SERVICIO' | 'PRODUCTO' | 'SUSCRIPCION'
  descripcion: string
  familia: string
  unidadMedida: string
  precio: number
  moneda: string
  stock?: number
  peso?: number
  dimensiones?: string
  especificacionesTecnicas?: Record<string, any>
  activo: boolean
}

// Filtros
export interface FiltrosCliente {
  busqueda?: string
  industria?: string
  activo?: boolean
}

export interface FiltrosContacto {
  busqueda?: string
  clienteId?: string
  departamento?: string
  activo?: boolean
}

export interface FiltrosProducto {
  busqueda?: string
  clienteId?: string
  tipo?: string
  familia?: string
  activo?: boolean
}

// Paginación
export interface Paginacion {
  pagina: number
  porPagina: number
  total: number
}

export interface RespuestaPaginada<T> {
  datos: T[]
  paginacion: Paginacion
}

// Breadcrumb
export interface BreadcrumbItem {
  label: string
  to?: string
}

// Usuario
export interface Usuario {
  id: string
  nombre: string
  email: string
  avatar?: string
  rol: string
}
