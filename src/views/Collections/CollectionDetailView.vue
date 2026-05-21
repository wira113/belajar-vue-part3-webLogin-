<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { collectionProducts } from '@/stores/products'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = computed(() => collectionProducts.find((p) => p.id === route.params.id))
const selectedSize = ref('')
const added = ref(false)

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)

const handleAddToCart = () => {
  if (!product.value) return
  cartStore.addToCart({ ...product.value })
  added.value = true
  setTimeout(() => (added.value = false), 2000)
}
</script>

<template>
  <div class="detail-container" v-if="product">
    <button class="back-btn" @click="router.back()">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Kembali
    </button>

    <div class="detail-layout">
      <!-- Left: Image -->
      <div class="detail-image">
        <img :src="product.image" :alt="product.name" />
        <span v-if="product.badge" class="product-badge" :style="{ background: product.badgeColor }">
          {{ product.badge }}
        </span>
      </div>

      <!-- Right: Info -->
      <div class="detail-info">
        <p class="category-tag">{{ product.category }}</p>
        <h1 class="product-name">{{ product.name }}</h1>
        <p class="product-price">{{ formatPrice(product.price) }}</p>

        <div class="divider"></div>

        <p class="product-description">{{ product.description }}</p>

        <!-- Sizes -->
        <div class="sizes-section" v-if="product.sizes && product.sizes.length">
          <p class="sizes-label">Pilih Ukuran</p>
          <div class="sizes">
            <button
              v-for="size in product.sizes"
              :key="size"
              class="size-btn"
              :class="{ selected: selectedSize === size }"
              @click="selectedSize = size"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <!-- Stock -->
        <p class="stock-info">
          <span class="stock-dot" :class="{ low: product.stock < 10 }"></span>
          {{ product.stock > 10 ? 'Stok tersedia' : `Sisa ${product.stock} item` }}
        </p>

        <!-- CTA -->
        <div class="cta-buttons">
          <button class="btn-cart" @click="handleAddToCart" :class="{ success: added }">
            <svg v-if="!added" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            {{ added ? 'Ditambahkan!' : 'Tambah ke Keranjang' }}
          </button>
          <button class="btn-buy" @click="handleAddToCart">Beli Sekarang</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Not found -->
  <div v-else class="not-found">
    <h2>Produk tidak ditemukan</h2>
    <button class="back-btn" @click="router.push('/collections')">Kembali ke Koleksi</button>
  </div>
</template>

<style scoped>
.detail-container {
  padding: 8rem 8rem 4rem;
  max-width: 1300px;
  margin: 0 auto;
  min-height: 100vh;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: var(--color-text);
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 2.5rem;
  opacity: 0.7;
  transition: opacity 0.3s;
  padding: 0;
}

.back-btn:hover {
  opacity: 1;
}

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: start;
}

.detail-image {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 4/5;
}

.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-badge {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  color: white;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.detail-info {
  padding-top: 1rem;
}

.category-tag {
  font-size: 0.85rem;
  font-weight: 600;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin: 0 0 0.8rem;
}

.product-name {
  font-size: 2.4rem;
  font-weight: 900;
  color: var(--color-heading);
  line-height: 1.2;
  margin: 0 0 1rem;
}

.product-price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0;
}

.divider {
  height: 1px;
  background: var(--color-border);
  margin: 1.5rem 0;
}

.product-description {
  font-size: 1rem;
  color: #666;
  line-height: 1.8;
  margin: 0 0 2rem;
}

.sizes-label {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.sizes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

.size-btn {
  width: 48px;
  height: 48px;
  border: 2px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.size-btn:hover,
.size-btn.selected {
  background: #111;
  color: white;
  border-color: #111;
}

html.dark .size-btn:hover,
html.dark .size-btn.selected {
  background: #fff;
  color: #111;
  border-color: #fff;
}

.stock-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 2rem;
}

.stock-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
}

.stock-dot.low {
  background: #f59e0b;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
}

.btn-cart {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 1rem;
  background: transparent;
  color: var(--color-text);
  border: 2px solid var(--color-text);
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-cart:hover {
  background: var(--color-text);
  color: var(--color-background);
}

.btn-cart.success {
  background: #22c55e;
  color: white;
  border-color: #22c55e;
}

.btn-buy {
  flex: 1;
  padding: 1rem;
  background: #111;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(0,0,0,0.2);
}

.btn-buy:hover {
  background: #333;
  transform: translateY(-2px);
}

html.dark .btn-buy {
  background: #fff;
  color: #111;
}

html.dark .btn-buy:hover {
  background: #ddd;
}

.not-found {
  padding: 10rem 2rem;
  text-align: center;
  min-height: 100vh;
}

@media (max-width: 1024px) {
  .detail-container {
    padding: 8rem 4rem 4rem;
  }
  .detail-layout {
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  .detail-container {
    padding: 7rem 1.5rem 3rem;
  }
  .detail-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
