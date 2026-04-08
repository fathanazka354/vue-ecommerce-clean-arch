<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  initialValue: {
    fullName: string
    address: string
    city: string
    phone: string
  }
}>()

const emit = defineEmits<{
  'submit': [address: any]
}>()

const form = ref({ ...props.initialValue })

const handleSubmit = () => {
  emit('submit', { ...form.value })
}
</script>

<template>
  <div class="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-50">
    <h2 class="text-2xl font-black mb-8 text-slate-900">Shipping Address</h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Recipient Name</label>
          <input v-model="form.fullName" type="text" required 
                 class="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-600 outline-none transition" />
        </div>
        <div>
          <label class="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Phone Number</label>
          <input v-model="form.phone" type="tel" required 
                 class="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-600 outline-none transition" />
        </div>
      </div>

      <div>
        <label class="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">City / District</label>
        <input v-model="form.city" type="text" required 
               class="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-600 outline-none transition" />
      </div>

      <div>
        <label class="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Full Address</label>
        <textarea v-model="form.address" required rows="3"
                  class="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-600 outline-none transition resize-none"></textarea>
      </div>

      <button type="submit" 
              class="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all duration-300 transform active:scale-[0.98] shadow-lg shadow-slate-100">
        Continue to Payment
      </button>
    </form>
  </div>
</template>
