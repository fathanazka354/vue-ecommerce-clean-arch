<script setup lang="ts">
import Navbar from '../components/layout/Navbar.vue'
import Footer from '../components/layout/Footer.vue'
</script>

<template>
  <div class="app-layout min-h-screen flex flex-col">
    <Navbar />
    
    <main class="container mx-auto px-4 py-8 flex-grow">
      <slot />
    </main>

    <Footer />
  </div>
</template>
