<script setup lang="ts">
/**
 * BaseRadio — Komponen radio button tunggal.
 * Biasanya digunakan di dalam BaseRadioGroup.
 */
interface Props {
  modelValue: string | number
  value: string | number
  label?: string
  disabled?: boolean
  name?: string
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>

<template>
  <label class="flex items-center gap-3 cursor-pointer group select-none">
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      @change="$emit('update:modelValue', value)"
      class="peer sr-only"
    />
    
    <!-- Custom Radio Circle -->
    <div class="w-6 h-6 rounded-full bg-white border-2 border-slate-100 transition-all duration-300 flex items-center justify-center
                peer-checked:border-indigo-600 peer-checked:bg-white
                group-hover:border-slate-200 peer-focus:ring-2 peer-focus:ring-indigo-600 peer-focus:ring-offset-2
                peer-disabled:opacity-50 peer-disabled:cursor-not-allowed">
      <!-- Inner Circle -->
      <div class="w-2.5 h-2.5 rounded-full bg-indigo-600 scale-0 transition-transform duration-300 peer-checked:scale-100"></div>
    </div>
    
    <span v-if="label" 
          class="text-sm font-bold text-slate-700 transition-colors group-hover:text-slate-900"
          :class="disabled ? 'opacity-50 cursor-not-allowed' : ''">
      {{ label }}
    </span>
  </label>
</template>
