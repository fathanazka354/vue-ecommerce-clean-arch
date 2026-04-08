<template>
  <!-- CheckoutView.vue -->
  <div class="checkout-view">
    <!-- Progress indicator -->
    <CheckoutProgress :current-step="currentStep" />

    <!-- Step: Address -->
    <AddressForm
      v-if="currentStep === 'address'"
      :initial-value="shippingAddress"
      @submit="saveAddress"
    />

    <!-- Step: Payment -->
    <PaymentSelector
      v-else-if="currentStep === 'payment'"
      :selected="paymentMethod"
      @select="selectPayment"
      @back="goToStep('address')"
    />

    <!-- Step: Review -->
    <OrderReview
      v-else-if="currentStep === 'review'"
      :address="shippingAddress"
      :payment-method="paymentMethod"
      :summary="cartSummary"
      :is-processing="isProcessing"
      :error="error"
      @confirm="placeOrder"
      @back="goToStep('payment')"
    />

    <!-- Step: Processing -->
    <div v-else-if="currentStep === 'processing'" class="processing">
      <LoadingSpinner />
      <p>Memproses pesanan kamu...</p>
    </div>

    <!-- Step: Failed -->
    <div v-else-if="currentStep === 'failed'" class="failed">
      <p>Pesanan gagal: {{ error }}</p>
      <button @click="goToStep('review')">Coba lagi</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs }    from 'pinia'
import { useCheckoutStore } from '../../stores/order.store'
import { useCart }          from '../../composables'
import CheckoutProgress   from '../../components/checkout/CheckoutProgress.vue'
import AddressForm        from '../../components/checkout/AddressForm.vue'
import PaymentSelector    from '../../components/checkout/PaymentSelector.vue'
import OrderReview        from '../../components/checkout/OrderReview.vue'
import LoadingSpinner     from '../../components/ui/LoadingSpinner.vue'

const checkoutStore = useCheckoutStore()
const {
  currentStep, shippingAddress, paymentMethod,
  isProcessing, error,
} = storeToRefs(checkoutStore)

const { saveAddress, selectPayment, placeOrder, goToStep } = checkoutStore
const { summary: cartSummary } = useCart()
</script>
