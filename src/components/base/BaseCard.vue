<template>
  <el-card :shadow="shadow" :body-style="bodyStyle">
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>
    <slot />
  </el-card>
</template>

<script setup lang="ts">
interface Props {
  shadow?: 'always' | 'hover' | 'never'
  bodyStyle?: Record<string, any>
}

withDefaults(defineProps<Props>(), {
  shadow: 'hover',
  bodyStyle: () => ({ padding: '20px' })
})
</script>
