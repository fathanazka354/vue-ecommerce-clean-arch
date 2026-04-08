<template>
  <div class="max-w-6xl mx-auto px-4 py-8 md:py-12">
    <h1 class="text-3xl md:text-4xl font-black text-slate-900 mb-8 md:mb-12 flex items-center gap-4">
      Keranjang Belanja
      <span v-if="!isEmpty" class="text-sm font-bold bg-indigo-600 text-white px-3 py-1 rounded-full">{{ items.length }}</span>
    </h1>

    <div v-if="isEmpty" class="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm">
      <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">🛒</div>
      <h2 class="text-2xl font-black text-slate-900 mb-2">Keranjang kamu kosong</h2>
      <p class="text-slate-400 mb-8">Wah, keranjangmu masih sepi nih. Yuk, cari produk impianmu!</p>
      <RouterLink :to="{ name: 'products' }" 
                  class="inline-block bg-slate-900 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-indigo-600 transition-all hover:shadow-xl hover:shadow-indigo-100 active:scale-95">
        Mulai Belanja
      </RouterLink>
    </div>

    <div v-else class="flex flex-col lg:flex-row gap-8 items-start">
      <!-- Cart items -->
      <section class="flex-1 w-full space-y-4">
        <CartItem
          v-for="item in items"
          :key="item.id"
          :item="item"
          @update-quantity="updateQuantity(item.id, $event)"
          @remove="removeItem(item.id)"
        />
      </section>

      <!-- Order summary -->
      <aside class="w-full lg:w-[400px] lg:sticky lg:top-8">
        <div class="bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100">
          <h2 class="text-xl font-black text-slate-900 mb-8 flex items-center justify-between">
            Ringkasan Pesanan
            <span class="text-xs font-black text-slate-300 uppercase tracking-widest">Summary</span>
          </h2>

          <div class="space-y-4 mb-8">
            <div class="flex justify-between items-center text-sm">
              <span class="text-slate-500 font-bold">Subtotal ({{ summary.itemCount }} item)</span>
              <span class="text-slate-900 font-black">{{ formatPrice(summary.subtotal) }}</span>
            </div>

            <div v-if="summary.discount > 0" class="flex justify-between items-center text-sm text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
              <span class="font-bold flex items-center gap-2">
                <span class="text-base">🏷️</span>
                Diskon Kupon
              </span>
              <span class="font-black">-{{ formatPrice(summary.discount) }}</span>
            </div>

            <div class="flex justify-between items-center text-sm">
              <span class="text-slate-500 font-bold">Ongkos Kirim</span>
              <span class="font-black" :class="summary.shipping === 0 ? 'text-emerald-500' : 'text-slate-900'">
                {{ summary.shipping === 0 ? 'GRATIS' : formatPrice(summary.shipping) }}
              </span>
            </div>

            <div class="flex justify-between items-center text-sm">
              <span class="text-slate-500 font-bold">PPN (11%)</span>
              <span class="text-slate-900 font-black">{{ formatPrice(summary.tax) }}</span>
            </div>
          </div>

          <div class="pt-6 border-t border-slate-100 mb-8">
            <div class="flex justify-between items-end">
              <div>
                <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Total Bayar</p>
                <p class="text-3xl font-black text-slate-900 leading-none">{{ formatPrice(summary.total) }}</p>
              </div>
            </div>
          </div>

          <!-- Coupon input -->
          <CouponInput
            :applied-code="couponCode"
            @apply="applyCoupon"
            @remove="removeCoupon"
          />

          <RouterLink
            :to="{ name: 'checkout' }"
            class="mt-8 w-full bg-indigo-600 text-white flex items-center justify-center gap-3 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-900 transition-all hover:shadow-2xl hover:shadow-indigo-200 active:scale-95 group transition-all"
          >
            Lanjut ke Checkout
            <span class="text-xl group-hover:translate-x-1 transition-transform">→</span>
          </RouterLink>

          <p class="mt-6 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
            <span class="text-sm">🛡️</span> Secure Checkout Guarantee
          </p>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '../../composables'
import CartItem    from '../../components/cart/CartItem.vue'
import CouponInput from '../../components/cart/CouponInput.vue'

const {
  items, isEmpty, summary, couponCode,
  updateQuantity, removeItem, applyCoupon, removeCoupon, formatPrice,
} = useCart()
</script>
