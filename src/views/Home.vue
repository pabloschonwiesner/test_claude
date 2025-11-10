<template>
  <div class="home">
    <base-card>
      <template #header>
        <h2>Bienvenido al Panel de Administración</h2>
      </template>

      <div class="welcome-content">
        <p class="welcome-text">
          Sistema de gestión integral con módulos de <strong>Clientes</strong>,
          <strong>Contactos</strong> y <strong>Productos</strong>.
        </p>

        <el-divider />

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon" style="background-color: #ecf5ff; color: #409eff">
              <el-icon :size="32"><User /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ totalClientes }}</div>
              <div class="stat-label">Clientes</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background-color: #f0f9ff; color: #67c23a">
              <el-icon :size="32"><Phone /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ totalContactos }}</div>
              <div class="stat-label">Contactos</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background-color: #fef0f0; color: #f56c6c">
              <el-icon :size="32"><Box /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ totalProductos }}</div>
              <div class="stat-label">Productos</div>
            </div>
          </div>
        </div>

        <el-divider />

        <div class="quick-actions">
          <h3>Acciones Rápidas</h3>
          <div class="actions-grid">
            <base-button type="primary" size="large" @click="router.push('/clientes')">
              <el-icon><User /></el-icon>
              Ver Clientes
            </base-button>
            <base-button type="success" size="large" @click="router.push('/contactos')">
              <el-icon><Phone /></el-icon>
              Ver Contactos
            </base-button>
            <base-button type="warning" size="large" @click="router.push('/productos')">
              <el-icon><Box /></el-icon>
              Ver Productos
            </base-button>
          </div>
        </div>

        <el-divider />

        <div class="features">
          <h3>Características del Sistema</h3>
          <ul class="features-list">
            <li>
              <el-icon color="#409eff"><Select /></el-icon>
              <span>Gestión completa de clientes con datos de auditoría</span>
            </li>
            <li>
              <el-icon color="#67c23a"><Select /></el-icon>
              <span>Contactos vinculados a clientes con información detallada</span>
            </li>
            <li>
              <el-icon color="#e6a23c"><Select /></el-icon>
              <span>Catálogo de productos con especificaciones técnicas</span>
            </li>
            <li>
              <el-icon color="#f56c6c"><Select /></el-icon>
              <span>Filtros avanzados y paginación en todas las listas</span>
            </li>
            <li>
              <el-icon color="#909399"><Select /></el-icon>
              <span>Formularios ABM completos con validaciones</span>
            </li>
          </ul>
        </div>
      </div>
    </base-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { User, Phone, Box, Select } from '@element-plus/icons-vue'
import { useClientesStore } from '@/stores/clientes'
import { useContactosStore } from '@/stores/contactos'
import { useProductosStore } from '@/stores/productos'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()
const clientesStore = useClientesStore()
const contactosStore = useContactosStore()
const productosStore = useProductosStore()

const totalClientes = computed(() => clientesStore.clientes.length)
const totalContactos = computed(() => contactosStore.contactos.length)
const totalProductos = computed(() => productosStore.productos.length)
</script>

<style scoped>
.home {
  width: 100%;
}

.welcome-content {
  padding: 10px 0;
}

.welcome-text {
  font-size: 16px;
  line-height: 1.6;
  color: #606266;
  margin-bottom: 10px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: 600;
  color: #303133;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 5px;
}

.quick-actions h3 {
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.features h3 {
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  font-size: 15px;
  color: #606266;
  border-bottom: 1px solid #ebeef5;
}

.features-list li:last-child {
  border-bottom: none;
}
</style>
