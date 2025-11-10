import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Home.vue')
      },
      // Rutas de Clientes
      {
        path: '/clientes',
        name: 'ClientesList',
        component: () => import('@/views/clientes/ClientesList.vue')
      },
      {
        path: '/clientes/nuevo',
        name: 'ClienteNuevo',
        component: () => import('@/views/clientes/ClienteForm.vue')
      },
      {
        path: '/clientes/editar/:id',
        name: 'ClienteEditar',
        component: () => import('@/views/clientes/ClienteForm.vue')
      },
      // Rutas de Contactos
      {
        path: '/contactos',
        name: 'ContactosList',
        component: () => import('@/views/contactos/ContactosList.vue')
      },
      {
        path: '/contactos/nuevo',
        name: 'ContactoNuevo',
        component: () => import('@/views/contactos/ContactoForm.vue')
      },
      {
        path: '/contactos/editar/:id',
        name: 'ContactoEditar',
        component: () => import('@/views/contactos/ContactoForm.vue')
      },
      // Rutas de Productos
      {
        path: '/productos',
        name: 'ProductosList',
        component: () => import('@/views/productos/ProductosList.vue')
      },
      {
        path: '/productos/nuevo',
        name: 'ProductoNuevo',
        component: () => import('@/views/productos/ProductoForm.vue')
      },
      {
        path: '/productos/editar/:id',
        name: 'ProductoEditar',
        component: () => import('@/views/productos/ProductoForm.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
