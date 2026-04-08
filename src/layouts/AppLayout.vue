<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

// Import all available layouts
import DefaultLayout from './DefaultLayout.vue'
import AuthLayout from './AuthLayout.vue'
import AccountLayout from './AccountLayout.vue'

const route = useRoute()

// Map layout name from meta to actual component
const layouts: Record<string, any> = {
  default: DefaultLayout,
  auth: AuthLayout,
  account: AccountLayout,
}

// Dynamically resolve layout, fallback to 'default'
const currentLayout = computed(() => {
  const layoutName = (route.meta?.layout as string) || 'default'
  return layouts[layoutName] || DefaultLayout
})
</script>

<template>
  <component :is="currentLayout">
    <!-- Slot for injecting the current page -->
    <slot />
  </component>
</template>
