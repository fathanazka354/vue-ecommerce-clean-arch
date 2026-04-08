<script setup lang="ts">
/**
 * BaseCheckbox — Komponen checkbox premium dengan custom styling.
 */
interface Props {
  modelValue: boolean
  label?: string
  error?: string
  required?: boolean
  disabled?: boolean
  name?: string
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<template>
  <div class="flex flex-col gap-1 w-full">
    <label class="flex items-center gap-3 cursor-pointer group select-none relative">
      <input
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
        class="peer sr-only"
      />
      
      <!-- Custom Checkbox Box -->
      <div class="w-6 h-6 rounded-lg bg-white border-2 border-slate-100 transition-all duration-300 flex items-center justify-center
                  peer-checked:bg-indigo-600 peer-checked:border-indigo-600 peer-checked:shadow-lg peer-checked:shadow-indigo-100
                  group-hover:border-slate-200 peer-focus:ring-2 peer-focus:ring-indigo-600 peer-focus:ring-offset-2
                  peer-disabled:opacity-50 peer-disabled:cursor-not-allowed">
        <!-- Check Icon -->
        <svg xmlns="http://www.w3.org/2000/svg" 
             class="h-4 w-4 text-white scale-0 transition-transform duration-300 peer-checked:scale-100" 
             viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
        </svg>
      </div>
      
      <span v-if="label" 
            class="text-sm font-bold text-slate-700 transition-colors group-hover:text-slate-900"
            :class="disabled ? 'opacity-50 cursor-not-allowed' : ''">
        {{ label }}
        <span v-if="required" class="text-red-500">*</span>
      </span>
    </label>
    
    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-9">
      {{ error }}
    </p>
  </div>
</template>
