<script setup lang="ts">
/**
 * BaseDateInput — Komponen input tanggal premium menggunakan HTML5 Date.
 */
interface Props {
  modelValue: string
  label?: string
  error?: string
  required?: boolean
  disabled?: boolean
  name?: string
  min?: string
  max?: string
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="flex flex-col gap-1.5 w-full">
    <label v-if="label" 
           :for="name"
           class="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <div class="relative group">
      <input
        :id="name"
        type="date"
        :value="modelValue"
        :required="required"
        :disabled="disabled"
        :min="min"
        :max="max"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        class="w-full px-5 py-4 rounded-2xl bg-white border-2 transition-all duration-300 outline-none font-bold text-slate-700
               cursor-pointer hover:border-slate-200 focus:border-indigo-600 focus:shadow-xl focus:shadow-indigo-50"
        :class="[
          error ? 'border-red-100 focus:border-red-500 bg-red-50/10' : 'border-slate-100',
          disabled ? 'opacity-50 cursor-not-allowed bg-slate-50' : 'cursor-pointer'
        ]"
      />
      
      <!-- Icon Wrapper (Optional, to hide native icon if needed or overlap) -->
      <span class="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300 group-focus-within:text-indigo-600">
        📅
      </span>
    </div>
    
    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-1">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
/* Reset native input appearance to some extent */
input[type="date"]::-webkit-calendar-picker-indicator {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  cursor: pointer;
  opacity: 0;
}
</style>
