<template>
  <el-container class="main-layout">
    <!-- Menú lateral izquierdo -->
    <el-aside :width="sidebarWidth" class="main-layout__sidebar">
      <div class="sidebar-logo">
        <h2>Admin Panel</h2>
      </div>

      <el-menu
        :default-active="activeMenu"
        class="sidebar-menu"
        :collapse="isCollapse"
        @select="handleMenuSelect"
      >
        <el-menu-item index="/clientes">
          <el-icon><User /></el-icon>
          <template #title>Clientes</template>
        </el-menu-item>

        <el-menu-item index="/contactos">
          <el-icon><Phone /></el-icon>
          <template #title>Contactos</template>
        </el-menu-item>

        <el-menu-item index="/productos">
          <el-icon><Box /></el-icon>
          <template #title>Productos</template>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- Contenedor principal -->
    <el-container class="main-layout__container">
      <!-- Header -->
      <el-header class="main-layout__header">
        <div class="header-left">
          <el-icon
            class="header-collapse-icon"
            @click="toggleSidebar"
          >
            <component :is="isCollapse ? 'Expand' : 'Fold'" />
          </el-icon>

          <el-breadcrumb separator="/" class="header-breadcrumb">
            <el-breadcrumb-item
              v-for="(item, index) in breadcrumbs"
              :key="index"
              :to="item.to"
            >
              {{ item.label }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="header-right">
          <el-popover
            placement="bottom-end"
            :width="250"
            trigger="click"
          >
            <template #reference>
              <div class="user-info">
                <el-avatar :size="36" :src="currentUser.avatar">
                  {{ currentUser.nombre.charAt(0) }}
                </el-avatar>
                <span class="user-name">{{ currentUser.nombre }}</span>
                <el-icon><CaretBottom /></el-icon>
              </div>
            </template>

            <div class="user-popover">
              <div class="user-popover__header">
                <el-avatar :size="60" :src="currentUser.avatar">
                  {{ currentUser.nombre.charAt(0) }}
                </el-avatar>
                <div class="user-popover__info">
                  <div class="user-popover__name">{{ currentUser.nombre }}</div>
                  <div class="user-popover__email">{{ currentUser.email }}</div>
                  <div class="user-popover__role">{{ currentUser.rol }}</div>
                </div>
              </div>

              <el-divider />

              <div class="user-popover__actions">
                <el-button text @click="handleProfile">
                  <el-icon><User /></el-icon>
                  Mi Perfil
                </el-button>
                <el-button text @click="handleSettings">
                  <el-icon><Setting /></el-icon>
                  Configuración
                </el-button>
                <el-button text @click="handleLogout">
                  <el-icon><SwitchButton /></el-icon>
                  Cerrar Sesión
                </el-button>
              </div>
            </div>
          </el-popover>
        </div>
      </el-header>

      <!-- Contenido principal -->
      <el-main class="main-layout__content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { BreadcrumbItem, Usuario } from '@/types'
import {
  User,
  Phone,
  Box,
  Fold,
  Expand,
  CaretBottom,
  Setting,
  SwitchButton
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

// Estado del sidebar
const isCollapse = ref(false)
const sidebarWidth = computed(() => isCollapse.value ? '64px' : '200px')

// Usuario actual (mock)
const currentUser = ref<Usuario>({
  id: '1',
  nombre: 'Juan Pérez',
  email: 'juan.perez@empresa.com',
  rol: 'Administrador'
})

// Menú activo
const activeMenu = computed(() => {
  const path = route.path
  if (path.startsWith('/clientes')) return '/clientes'
  if (path.startsWith('/contactos')) return '/contactos'
  if (path.startsWith('/productos')) return '/productos'
  return '/'
})

// Breadcrumbs
const breadcrumbs = ref<BreadcrumbItem[]>([])

// Actualizar breadcrumbs basado en la ruta
watch(
  () => route.path,
  () => {
    updateBreadcrumbs()
  },
  { immediate: true }
)

const updateBreadcrumbs = () => {
  const items: BreadcrumbItem[] = [{ label: 'Inicio', to: '/' }]

  const path = route.path
  const pathSegments = path.split('/').filter(Boolean)

  if (pathSegments.length > 0) {
    const module = pathSegments[0]
    const moduleLabel = module.charAt(0).toUpperCase() + module.slice(1)

    items.push({
      label: moduleLabel,
      to: `/${module}`
    })

    if (pathSegments.length > 1) {
      const action = pathSegments[1]
      if (action === 'nuevo') {
        items.push({ label: 'Nuevo' })
      } else if (action === 'editar') {
        items.push({ label: 'Editar' })
      } else {
        items.push({ label: 'Detalle' })
      }
    }
  }

  breadcrumbs.value = items
}

const toggleSidebar = () => {
  isCollapse.value = !isCollapse.value
}

const handleMenuSelect = (index: string) => {
  router.push(index)
}

const handleProfile = () => {
  console.log('Ver perfil')
}

const handleSettings = () => {
  console.log('Configuración')
}

const handleLogout = () => {
  console.log('Cerrar sesión')
}
</script>

<style scoped>
.main-layout {
  height: 100vh;
  width: 100vw;
}

.main-layout__sidebar {
  background-color: #304156;
  overflow-x: hidden;
  transition: width 0.3s;
}

.sidebar-logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
}

.sidebar-menu {
  border-right: none;
  background-color: #304156;
}

.sidebar-menu :deep(.el-menu-item) {
  color: #bfcbd9;
}

.sidebar-menu :deep(.el-menu-item:hover) {
  background-color: #263445 !important;
  color: #fff;
}

.sidebar-menu :deep(.el-menu-item.is-active) {
  background-color: #409eff !important;
  color: #fff;
}

.main-layout__container {
  flex-direction: column;
}

.main-layout__header {
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-collapse-icon {
  font-size: 20px;
  cursor: pointer;
  transition: color 0.3s;
}

.header-collapse-icon:hover {
  color: #409eff;
}

.header-breadcrumb {
  font-size: 14px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.user-info:hover {
  background-color: #f5f7fa;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
}

.user-popover__header {
  display: flex;
  gap: 15px;
  align-items: center;
  margin-bottom: 10px;
}

.user-popover__info {
  flex: 1;
}

.user-popover__name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.user-popover__email {
  font-size: 13px;
  color: #909399;
  margin-bottom: 4px;
}

.user-popover__role {
  font-size: 12px;
  color: #606266;
  background-color: #f4f4f5;
  padding: 2px 8px;
  border-radius: 3px;
  display: inline-block;
}

.user-popover__actions {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.user-popover__actions .el-button {
  justify-content: flex-start;
  width: 100%;
}

.main-layout__content {
  background-color: #f0f2f5;
  padding: 20px;
  overflow-y: auto;
}
</style>
