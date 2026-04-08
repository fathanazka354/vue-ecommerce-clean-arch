<script setup lang="ts">
const props = defineProps<{
  currentStep: 'address' | 'payment' | 'review' | 'processing' | 'failed'
}>()

const steps = [
  { id: 'address', label: 'Shipping', icon: '📍' },
  { id: 'payment', label: 'Payment', icon: '💳' },
  { id: 'review', label: 'Review', icon: '📝' },
]

const getStepStatus = (id: string) => {
  const currentIndex = steps.findIndex(s => s.id === props.currentStep)
  const stepIndex = steps.findIndex(s => s.id === id)
  
  if (currentIndex === -1) return 'completed' // for processing/failed
  if (stepIndex < currentIndex) return 'completed'
  if (stepIndex === currentIndex) return 'active'
  return 'pending'
}
</script>

<template>
  <div class="flex items-center justify-between mb-12 max-w-2xl mx-auto px-4">
    <template v-for="(step, i) in steps" :key="step.id">
      <!-- Step -->
      <div class="flex flex-col items-center gap-2 relative">
        <div class="w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-500 shadow-sm"
             :class="{
               'bg-indigo-600 text-white': getStepStatus(step.id) === 'active',
               'bg-green-100 text-green-600': getStepStatus(step.id) === 'completed',
               'bg-slate-100 text-slate-400': getStepStatus(step.id) === 'pending'
             }">
          <span v-if="getStepStatus(step.id) === 'completed'">✓</span>
          <span v-else>{{ step.icon }}</span>
        </div>
        <span class="text-[10px] font-black uppercase tracking-widest"
              :class="getStepStatus(step.id) === 'active' ? 'text-indigo-600' : 'text-slate-400'">
          {{ step.label }}
        </span>
      </div>

      <!-- Connector -->
      <div v-if="i < steps.length - 1" 
           class="flex-1 h-[2px] mx-4 transition-all duration-500"
           :class="getStepStatus(steps[i+1].id) !== 'pending' ? 'bg-indigo-600' : 'bg-slate-100'">
      </div>
    </template>
  </div>
</template>
