<script setup lang="ts">
import BaseDateInput from './BaseDateInput.vue'

/**
 * BaseRangeDateInput — Komponen untuk memilih rentang tanggal (dari - sampai).
 */
interface Props {
  startDate: string
  endDate: string
  label?: string
  error?: string
  required?: boolean
  disabled?: boolean
  name?: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:startDate': [value: string]
  'update:endDate': [value: string]
}>()
</script>

<template>
  <div class="flex flex-col gap-1.5 w-full">
    <span v-if="label" class="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </span>

    <div class="flex flex-col md:flex-row items-center gap-4">
      <BaseDateInput
        label="Start Date"
        :model-value="startDate"
        :disabled="disabled"
        :max="endDate"
        @update:model-value="emit('update:startDate', $event)"
      />
      
      <div class="hidden md:block text-slate-300 font-bold mt-6">→</div>
      
      <BaseDateInput
        label="End Date"
        :model-value="endDate"
        :disabled="disabled"
        :min="startDate"
        @update:model-value="emit('update:endDate', $event)"
      />
    </div>

    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-1">
      {{ error }}
    </p>
  </div>
</template>
