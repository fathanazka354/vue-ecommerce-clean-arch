<script setup lang="ts">
const props = defineProps<{
  selected: string
}>()

const emit = defineEmits<{
  'select': [id: string]
  'back': []
}>()

const methods = [
  { id: 'bank_transfer', name: 'Bank Transfer', icon: '🏦', desc: 'Manual verification (12-24h)' },
  { id: 'credit_card', name: 'Credit Card', icon: '💳', desc: 'Instant confirmation' },
  { id: 'e_wallet', name: 'E-Wallet', icon: '📱', desc: 'OVO, GoPay, ShopeePay' },
]

const handleContinue = () => {
  if (props.selected) {
    // Already selected via emit
  }
}
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-8">
    <div class="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-50">
      <h2 class="text-2xl font-black mb-8 text-slate-900">Payment Method</h2>

      <div class="space-y-4">
        <label v-for="method in methods" :key="method.id" 
               class="flex items-center gap-6 p-6 rounded-2xl border-2 transition-all cursor-pointer group"
               :class="selected === method.id ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-slate-200'">
          <input type="radio" :value="method.id" :checked="selected === method.id" 
                 @change="$emit('select', method.id)" class="hidden" />
          
          <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition">
            {{ method.icon }}
          </div>
          
          <div class="flex-1">
            <p class="font-bold text-slate-900">{{ method.name }}</p>
            <p class="text-xs text-slate-500">{{ method.desc }}</p>
          </div>

          <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center"
               :class="selected === method.id ? 'border-indigo-600' : 'border-slate-200'">
            <div v-show="selected === method.id" class="w-3 h-3 bg-indigo-600 rounded-full"></div>
          </div>
        </label>
      </div>

      <div class="flex flex-col md:flex-row gap-4 mt-12">
        <button @click="$emit('back')" 
                class="flex-1 py-4 text-slate-500 font-bold hover:text-slate-900 transition font-bold">
          Back
        </button>
        <button @click="handleContinue" :disabled="!selected"
                class="flex-[2] bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 disabled:bg-slate-300 transition shadow-lg shadow-slate-100">
          Continue to Review
        </button>
      </div>
    </div>
  </div>
</template>
