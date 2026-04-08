<script setup lang="ts">
/**
 * BaseTextArea — Komponen textarea dasar dengan v-model.
 */
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  rows?: number
  error?: string
  required?: boolean
  disabled?: boolean
  name?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  rows: 4,
  required: false,
  disabled: false
})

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
    
    <textarea
      :id="name"
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :required="required"
      :disabled="disabled"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      class="w-full px-5 py-4 rounded-2xl bg-white border-2 transition-all duration-300 outline-none font-bold text-slate-700 resize-none"
      :class="[
        error 
          ? 'border-red-100 focus:border-red-500 bg-red-50/10' 
          : 'border-slate-100 focus:border-indigo-600 focus:shadow-xl focus:shadow-indigo-50 hover:border-slate-200',
        disabled ? 'opacity-50 cursor-not-allowed bg-slate-50' : 'cursor-text'
      ]"
    ></textarea>
    
    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-1">
      {{ error }}
    </p>
  </div>
</template>
