# Vue3 + Pinia Admin Dashboard

Sistema de administración completo desarrollado con Vue3, Pinia y Element Plus. Incluye gestión de Clientes, Contactos y Productos con funcionalidades ABM (Alta, Baja, Modificación) completas.

## Características Principales

### Arquitectura
- **Vue 3** con Composition API y TypeScript
- **Pinia** para gestión de estado
- **Vue Router** para navegación
- **Element Plus** como framework de UI (con componentes wrapeados)
- **Vite** como bundler

### Módulos Implementados

#### 1. Clientes
- Lista con filtros avanzados (búsqueda, industria, estado)
- Paginación del lado del cliente
- Formulario ABM con validaciones
- Campos: código, nombre, descripción, dirección completa, industria, contacto
- Datos de auditoría (creado por, fecha creación, modificado por, fecha modificación)

#### 2. Contactos
- Lista con filtros (búsqueda, cliente, departamento, estado)
- Vinculación con clientes
- Indicador de contacto principal
- Campos: nombre, apellido, cargo, email, teléfono, celular, departamento
- Datos de auditoría completos

#### 3. Productos
- Lista con filtros múltiples (búsqueda, cliente, tipo, familia, estado)
- Tipos: Producto, Servicio, Suscripción
- Gestión de precios con múltiples monedas
- Especificaciones técnicas dinámicas (clave-valor)
- Campos físicos: stock, peso, dimensiones
- Datos de auditoría completos

### Layout y UI

#### Layout Principal
- **Menú lateral izquierdo** colapsable con navegación a módulos
- **Header superior** con:
  - Breadcrumb dinámico
  - Avatar de usuario
  - Popover de perfil con información del usuario
  - Opciones: Mi Perfil, Configuración, Cerrar Sesión
- **Área central** para contenido con rutas hijas

#### Componentes Base Wrapeados
Todos los componentes de Element Plus están envueltos en componentes propios:
- `BaseButton` - Botones personalizados
- `BaseInput` - Campos de texto
- `BaseSelect` - Selectores con opciones
- `BaseTable` - Tablas con paginación integrada
- `BaseDialog` - Diálogos modales
- `BaseForm` - Formularios con validación
- `BaseCard` - Tarjetas de contenido

### Funcionalidades de Tablas

Cada lista incluye:
- **Filtros en tiempo real** que se aplican al buscar
- **Paginación completa** con:
  - Selector de cantidad de elementos por página (10, 20, 50, 100)
  - Navegación por páginas
  - Total de registros
  - Ir a página específica
- **Acciones por fila**:
  - Editar (botón circular azul)
  - Eliminar (botón circular rojo con confirmación)
- **Estados visuales**:
  - Tags de colores para estados (Activo/Inactivo)
  - Tags tipados para tipos de producto
  - Iconos para contactos principales

### Funcionalidades ABM

Cada módulo cuenta con:
- **Crear**: Formulario completo con validaciones
- **Editar**: Carga de datos existentes y actualización
- **Eliminar**: Confirmación con dialog modal
- **Validaciones**:
  - Campos requeridos
  - Formato de email
  - Longitud de textos
  - Valores numéricos
- **Estados de carga**: Indicadores durante operaciones asíncronas
- **Mensajes de feedback**: Success/Error toast messages

## Estructura del Proyecto

```
src/
├── components/
│   └── base/           # Componentes wrapper de Element Plus
│       ├── BaseButton.vue
│       ├── BaseInput.vue
│       ├── BaseSelect.vue
│       ├── BaseTable.vue
│       ├── BaseDialog.vue
│       ├── BaseForm.vue
│       └── BaseCard.vue
├── data/
│   └── mockData.ts     # Datos de prueba para desarrollo
├── layouts/
│   └── MainLayout.vue  # Layout principal con menú y header
├── router/
│   └── index.ts        # Configuración de rutas
├── stores/
│   ├── clientes.ts     # Store de Pinia para clientes
│   ├── contactos.ts    # Store de Pinia para contactos
│   └── productos.ts    # Store de Pinia para productos
├── types/
│   └── index.ts        # Tipos TypeScript
├── views/
│   ├── Home.vue        # Página de inicio
│   ├── clientes/
│   │   ├── ClientesList.vue
│   │   └── ClienteForm.vue
│   ├── contactos/
│   │   ├── ContactosList.vue
│   │   └── ContactoForm.vue
│   └── productos/
│       ├── ProductosList.vue
│       └── ProductoForm.vue
├── App.vue
└── main.ts
```

## Instalación y Ejecución

### Requisitos Previos
- Node.js 16+
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Ejecutar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Build para Producción

```bash
# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## Datos de Prueba

El sistema incluye datos mock precargados:
- **5 Clientes** de diferentes industrias
- **5 Contactos** vinculados a los clientes
- **6 Productos** de diferentes tipos y familias

Los datos se encuentran en `src/data/mockData.ts` y son utilizados por los stores de Pinia.

## Stores de Pinia

Cada store implementa:
- **Estado**: Datos, loading, filtros, paginación
- **Getters**: Datos computados (ej: clientesActivos, industrias)
- **Actions**:
  - `obtener[Entidad]s()` - Lista con filtros y paginación
  - `obtener[Entidad]PorId()` - Obtener uno por ID
  - `crear[Entidad]()` - Crear nuevo
  - `actualizar[Entidad]()` - Actualizar existente
  - `eliminar[Entidad]()` - Eliminar
  - `resetFiltros()` - Limpiar filtros

Todas las operaciones simulan llamadas asíncronas con delays para imitar comportamiento de API real.

## Tipos TypeScript

El sistema está completamente tipado con TypeScript. Los tipos principales incluyen:
- `Cliente` - Entidad de cliente con todos sus campos
- `Contacto` - Entidad de contacto vinculada a cliente
- `Producto` - Entidad de producto vinculada a cliente
- `AuditFields` - Campos de auditoría reutilizables
- `Filtros[Entidad]` - Tipos para filtros de cada módulo
- `Paginacion` - Tipo para información de paginación
- `RespuestaPaginada<T>` - Respuesta genérica con datos y paginación

## Navegación

### Rutas Principales
- `/` - Dashboard / Home
- `/clientes` - Lista de clientes
- `/clientes/nuevo` - Crear nuevo cliente
- `/clientes/editar/:id` - Editar cliente
- `/contactos` - Lista de contactos
- `/contactos/nuevo` - Crear nuevo contacto
- `/contactos/editar/:id` - Editar contacto
- `/productos` - Lista de productos
- `/productos/nuevo` - Crear nuevo producto
- `/productos/editar/:id` - Editar producto

## Próximas Mejoras Sugeridas

- Integración con API REST real
- Autenticación y autorización
- Exportación a Excel/PDF
- Gráficos y reportes
- Búsqueda avanzada con múltiples criterios
- Historial de cambios (audit log)
- Importación masiva de datos
- Configuración de columnas visibles en tablas
- Vistas guardadas con filtros predefinidos

## Tecnologías Utilizadas

- **Vue 3.4+** - Framework progresivo de JavaScript
- **TypeScript 5.3+** - Superset tipado de JavaScript
- **Pinia 2.1+** - Store oficial de Vue
- **Vue Router 4.2+** - Router oficial de Vue
- **Element Plus 2.5+** - Librería de componentes UI
- **Vite 5.0+** - Build tool de nueva generación

## Licencia

Este proyecto es un ejemplo de código abierto para fines educativos y de demostración.
