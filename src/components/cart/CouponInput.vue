<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  appliedCode: string | null
}>()

const emit = defineEmits<{
  'apply': [code: string]
  'remove': []
}>()

const code = ref('')

const handleApply = () => {
  if (code.value) {
    emit('apply', code.value)
    code.value = ''
  }
}
</script>

<template>
  <div class="mt-8 pt-8 border-t border-slate-100">
    <div v-if="appliedCode" class="flex items-center justify-between bg-emerald-50 p-4 rounded-xl border border-emerald-100">
      <div class="flex items-center gap-3">
        <span class="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-xl">🎟️</span>
        <div>
          <p class="text-[10px] font-black uppercase tracking-widest text-emerald-400">Coupon Applied</p>
          <p class="font-bold text-emerald-700 uppercase">{{ appliedCode }}</p>
        </div>
      </div>
      <button @click="$emit('remove')" class="text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-red-500 transition-colors">
        Remove
      </button>
    </div>

    <div v-else class="space-y-4">
      <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Have a coupon code?</p>
      <form @submit.prevent="handleApply" class="flex gap-2">
        <input v-model="code" type="text" placeholder="PROMO CODE" 
               class="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-700 placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition uppercase" />
        <button type="submit" :disabled="!code"
                class="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 transition-all active:scale-95 shadow-lg shadow-slate-200">
          Apply
        </button>
      </form>
    </div>
  </div>
</template>
