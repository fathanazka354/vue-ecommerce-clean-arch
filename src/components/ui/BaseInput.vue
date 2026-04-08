<script setup lang="ts">
/**
 * BaseInput — Komponen input dasar yang mendukung v-model,
 * label, error message, dan berbagai tipe input.
 */
interface Props {
  modelValue: string | number
  label?: string
  placeholder?: string
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url'
  error?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
  name?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  required: false,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = props.type === 'number' ? Number(target.value) : target.value
  emit('update:modelValue', value)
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
      <input
        :id="name"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        @input="handleInput"
        class="w-full px-5 py-4 rounded-2xl bg-white border-2 transition-all duration-300 outline-none font-bold text-slate-700"
        :class="[
          error 
            ? 'border-red-100 focus:border-red-500 bg-red-50/10' 
            : 'border-slate-100 focus:border-indigo-600 focus:shadow-xl focus:shadow-indigo-50 group-hover:border-slate-200',
          disabled ? 'opacity-50 cursor-not-allowed bg-slate-50' : 'cursor-text'
        ]"
      />
      
      <!-- Validation Indicator -->
      <div v-if="error" class="absolute right-4 top-1/2 -translate-y-1/2 text-red-500">
        ⚠️
      </div>
    </div>
    
    <p v-if="error" class="text-[10px] font-bold text-red-500 ml-1 animate-in fade-in slide-in-from-top-1">
      {{ error }}
    </p>
  </div>
</template>
