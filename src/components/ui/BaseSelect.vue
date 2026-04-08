<script setup lang="ts">
/**
 * BaseSelect — Komponen select dasar (native) yang dirancang premium.
 * Mendukung single & multiple selection.
 */
interface Option {
  label: string
  value: string | number
}

interface Props {
  modelValue: any
  options: Option[]
  label?: string
  placeholder?: string
  multiple?: boolean
  error?: string
  required?: boolean
  disabled?: boolean
  name?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select an option',
  multiple: false,
  required: false,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  if (props.multiple) {
    const values = Array.from(target.selectedOptions).map(opt => opt.value)
    emit('update:modelValue', values)
  } else {
    emit('update:modelValue', target.value)
  }
}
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
      <select
        :id="name"
        :value="modelValue"
        :multiple="multiple"
        :required="required"
        :disabled="disabled"
        @change="handleChange"
        class="w-full px-5 py-4 rounded-2xl bg-white border-2 transition-all duration-300 outline-none font-bold text-slate-700 appearance-none cursor-pointer"
        :class="[
          error 
            ? 'border-red-100 focus:border-red-500 bg-red-50/10' 
            : 'border-slate-100 focus:border-indigo-600 focus:shadow-xl focus:shadow-indigo-50 group-hover:border-slate-200',
          disabled ? 'opacity-50 cursor-not-allowed bg-slate-50' : '',
          multiple ? 'h-auto min-h-[120px]' : 'h-[60px]'
        ]"
      >
        <option v-if="placeholder && !multiple" value="" disabled selected>{{ placeholder }}</option>
        <option v-for="opt in options" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
      
      <!-- Custom Chevron (only for single select) -->
      <div v-if="!multiple" 
           class="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300 group-focus-within:text-indigo-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </div>
    </div>
    
    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-1">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
/* Remove native multiple scrollbar styling if needed */
select[multiple] {
  padding: 8px;
}
select[multiple] option {
  padding: 8px 12px;
  border-radius: 12px;
  margin-bottom: 4px;
}
select[multiple] option:checked {
  background: #4f46e5 !important;
  color: white !important;
}
</style>
