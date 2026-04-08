<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

/**
 * BaseDropdown — Komponen dropdown generik.
 * Mendukung kustomisasi pemicu (trigger) dan isi (content).
 */
interface Props {
  align?: 'left' | 'right'
  closeOnSelect?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  align: 'right',
  closeOnSelect: true
})

const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const toggle = () => (isOpen.value = !isOpen.value)
const close = () => (isOpen.value = false)

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    close()
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))

defineExpose({ close })
</script>

<template>
  <div class="relative inline-block text-left" ref="dropdownRef">
    <!-- Trigger -->
    <div @click="toggle" class="cursor-pointer">
      <slot name="trigger" :is-open="isOpen"></slot>
    </div>

    <!-- Content -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0 -translate-y-2"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 -translate-y-2"
    >
      <div
        v-if="isOpen"
        class="absolute z-50 mt-2 min-w-[200px] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
        :class="[align === 'right' ? 'right-0' : 'left-0']"
        @click="closeOnSelect && close()"
      >
        <slot name="content"></slot>
      </div>
    </Transition>
  </div>
</template>
