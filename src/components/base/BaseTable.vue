<template>
  <div class="base-table">
    <el-table
      :data="data"
      :border="border"
      :stripe="stripe"
      :loading="loading"
      :height="height"
      :max-height="maxHeight"
      @selection-change="emit('selection-change', $event)"
      @sort-change="emit('sort-change', $event)"
    >
      <slot />
    </el-table>

    <div v-if="showPagination" class="base-table__pagination">
      <el-pagination
        :current-page="pagination.pagina"
        :page-size="pagination.porPagina"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Paginacion } from '@/types'

interface Props {
  data: any[]
  pagination?: Paginacion
  loading?: boolean
  border?: boolean
  stripe?: boolean
  height?: string | number
  maxHeight?: string | number
  showPagination?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
  border: true,
  stripe: true,
  showPagination: true
})

const emit = defineEmits<{
  'selection-change': [selection: any[]]
  'sort-change': [sort: any]
  'page-change': [page: number]
  'size-change': [size: number]
}>()

const handleCurrentChange = (page: number) => {
  emit('page-change', page)
}

const handleSizeChange = (size: number) => {
  emit('size-change', size)
}
</script>

<style scoped>
.base-table {
  width: 100%;
}

.base-table__pagination {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
