<template>
  <el-select
    :model-value="modelValue"
    :placeholder="placeholder"
    :size="size"
    :disabled="disabled"
    :clearable="clearable"
    :filterable="filterable"
    :multiple="multiple"
    @update:model-value="emit('update:modelValue', $event)"
    @change="emit('change', $event)"
  >
    <el-option
      v-for="option in options"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :disabled="option.disabled"
    />
  </el-select>
</template>

<script setup lang="ts">
export interface SelectOption {
  label: string
  value: any
  disabled?: boolean
}

interface Props {
  modelValue: any
  options: SelectOption[]
  placeholder?: string
  size?: 'large' | 'default' | 'small'
  disabled?: boolean
  clearable?: boolean
  filterable?: boolean
  multiple?: boolean
}

withDefaults(defineProps<Props>(), {
  placeholder: 'Seleccionar',
  size: 'default',
  disabled: false,
  clearable: true,
  filterable: false,
  multiple: false
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
  change: [value: any]
}>()
</script>
