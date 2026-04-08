<script setup lang="ts">
import Navbar from '../components/layout/Navbar.vue'
import Footer from '../components/layout/Footer.vue'
import AccountSidebar from '../components/layout/AccountSidebar.vue'
</script>

<template>
  <div class="app-layout min-h-screen flex flex-col">
    <Navbar />
    
    <main class="container mx-auto px-4 py-8 flex-grow">
      <div class="flex flex-col md:flex-row gap-8">
        <!-- Sidebar Navigation -->
        <AccountSidebar />
        
        <!-- Main Content Area -->
        <div class="flex-grow">
          <slot />
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
