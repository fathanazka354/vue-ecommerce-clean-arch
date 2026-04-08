<template>
  <footer class="bg-slate-900 text-slate-300 mt-auto py-12">
    <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Vue Shop</h3>
        <p class="text-sm">Modern e-commerce boilerplate built with Vue 3, Pinia, and TypeScript.</p>
      </div>
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Quick Links</h3>
        <ul class="space-y-2 text-sm">
          <li><RouterLink to="/products" class="hover:text-white transition">All Products</RouterLink></li>
          <li><RouterLink to="/cart" class="hover:text-white transition">Shopping Cart</RouterLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Support</h3>
        <ul class="space-y-2 text-sm">
          <li class="hover:text-white transition cursor-pointer">Terms & Conditions</li>
          <li class="hover:text-white transition cursor-pointer">Privacy Policy</li>
        </ul>
      </div>
    </div>
    <div class="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
      &copy; 2026 Vue Shop. All rights reserved.
    </div>
  </footer>
</template>
