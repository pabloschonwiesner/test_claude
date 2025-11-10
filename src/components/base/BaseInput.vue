<template>
  <el-input
    :model-value="modelValue"
    :placeholder="placeholder"
    :type="type"
    :size="size"
    :disabled="disabled"
    :clearable="clearable"
    :prefix-icon="prefixIcon"
    :suffix-icon="suffixIcon"
    @update:model-value="emit('update:modelValue', $event)"
    @change="emit('change', $event)"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
  >
    <template v-if="$slots.prepend" #prepend>
      <slot name="prepend" />
    </template>
    <template v-if="$slots.append" #append>
      <slot name="append" />
    </template>
  </el-input>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string | number
  placeholder?: string
  type?: string
  size?: 'large' | 'default' | 'small'
  disabled?: boolean
  clearable?: boolean
  prefixIcon?: any
  suffixIcon?: any
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  type: 'text',
  size: 'default',
  disabled: false,
  clearable: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [value: string | number]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()
</script>
