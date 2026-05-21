<script setup lang="ts">
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)
}

const handleCheckout = () => {
  if (cartStore.items.length === 0) return
  alert('Checkout berhasil! Terima kasih telah berbelanja di MENLY.')
  cartStore.clearCart()
  cartStore.isCartOpen = false
}
</script>

<template>
  <div v-if="cartStore.isCartOpen" class="cart-overlay" @click.self="cartStore.toggleCart">
    <div class="cart-sidebar">
      <div class="cart-header">
        <h2>Keranjang Belanja</h2>
        <button class="close-btn" @click="cartStore.toggleCart">✕</button>
      </div>

      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <p>Keranjang masih kosong</p>
      </div>

      <div v-else class="cart-items">
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-image" />
          <div class="item-details">
            <h4>{{ item.name }}</h4>
            <p class="item-price">{{ formatPrice(item.price) }}</p>
            <div class="quantity-controls">
              <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</button>
            </div>
          </div>
          <button class="remove-btn" @click="cartStore.removeFromCart(item.id)">🗑</button>
        </div>
      </div>

      <div class="cart-footer" v-if="cartStore.items.length > 0">
        <div class="cart-total">
          <span>Total</span>
          <strong>{{ formatPrice(cartStore.totalPrice) }}</strong>
        </div>
        <button class="checkout-btn" @click="handleCheckout">Checkout Sekarang</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.cart-sidebar {
  background: var(--color-background);
  color: var(--color-text);
  width: 400px;
  max-width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
  animation: slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideLeft {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.cart-header {
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-border);
}

.cart-header h2 {
  font-size: 1.2rem;
  font-weight: 800;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: var(--color-text);
}

.empty-cart {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  font-size: 1rem;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.item-image {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 10px;
}

.item-details {
  flex: 1;
}

.item-details h4 {
  font-size: 0.95rem;
  font-weight: 600;
  margin: 0 0 0.3rem;
}

.item-price {
  font-size: 0.9rem;
  color: #666;
  margin: 0 0 0.5rem;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-controls button {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #e53e3e;
  font-size: 1.2rem;
  padding: 0.5rem;
}

.cart-footer {
  padding: 1.5rem;
  border-top: 1px solid var(--color-border);
}

.cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.checkout-btn {
  width: 100%;
  padding: 1rem;
  background: #111;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
}

.checkout-btn:hover {
  background: #333;
}

/* Adjustments for dark mode */
html.dark .cart-sidebar {
  background: #181818;
}
html.dark .checkout-btn {
  background: #fff;
  color: #111;
}
html.dark .checkout-btn:hover {
  background: #eee;
}
</style>
