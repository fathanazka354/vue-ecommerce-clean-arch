<script setup lang="ts">
import BaseRadio from './BaseRadio.vue'

/**
 * BaseRadioGroup — Wadah untuk sekumpulan BaseRadio.
 */
interface Option {
  label: string
  value: string | number
}

interface Props {
  modelValue: string | number
  options: Option[]
  label?: string
  error?: string
  required?: boolean
  disabled?: boolean
  name: string
  inline?: boolean
}

withDefaults(defineProps<Props>(), {
  inline: false,
  required: false,
  disabled: false
})

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>

<template>
  <div class="flex flex-col gap-1.5 w-full">
    <span v-if="label" class="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </span>

    <div :class="[
      'flex gap-4 p-4 bg-slate-50 rounded-2xl border-2 border-slate-50 transition-all duration-300',
      inline ? 'flex-row' : 'flex-col',
      error ? 'border-red-100 bg-red-50/10' : 'group-hover:border-slate-100'
    ]">
      <BaseRadio
        v-for="opt in options"
        :key="opt.value"
        :name="name"
        :value="opt.value"
        :label="opt.label"
        :model-value="modelValue"
        :disabled="disabled"
        @update:model-value="$emit('update:modelValue', $event)"
      />
    </div>

    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-1">
      {{ error }}
    </p>
  </div>
</template>
