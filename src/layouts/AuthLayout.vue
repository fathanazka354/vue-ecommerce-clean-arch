<script setup lang="ts">
// Tidak menggunakan Navbar atau Footer di Auth Layout
// Layout dirancang terpusat / full-screen.
</script>

<template>
  <div class="auth-layout min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
    <!-- Dekorasi background abstrak untuk menonjolkan visual "wow" -->
    <div class="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none"></div>
    
    <!-- Link kembali ke beranda -->
    <router-link to="/" class="absolute top-6 left-6 flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-medium">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
      </svg>
      Kembali ke Toko
    </router-link>

    <!-- Content / Form login & register via slot -->
    <div class="w-full max-w-md p-4 relative z-10">
      <slot />
    </div>
  </div>
</template>
