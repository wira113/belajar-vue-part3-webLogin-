<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { collectionProducts } from '@/stores/products'

const router = useRouter()
const cartStore = useCartStore()

const activeFilter = ref('Semua')
const filters = ['Semua', 'Baju & Kemeja', 'Celana', 'Jaket']

const filteredProducts = computed(() => {
  if (activeFilter.value === 'Semua') return collectionProducts
  return collectionProducts.filter((p) => p.category === activeFilter.value)
})

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)

const goToDetail = (id: string) => {
  router.push(`/collections/${id}`)
}
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Semua <span>Koleksi</span></h1>
      <p class="page-subtitle">
        Jelajahi seluruh katalog pakaian pria kami. Dari kemeja kasual, kaos santai, hingga celana
        premium.
      </p>
    </div>

    <!-- Filters/Categories -->
    <div class="filter-bar">
      <button
        v-for="filter in filters"
        :key="filter"
        class="filter-btn"
        :class="{ active: activeFilter === filter }"
        @click="activeFilter = filter"
      >
        {{ filter }}
      </button>
    </div>

    <section class="collections">
      <transition-group name="fade" tag="div" class="product-grid">
        <div
          class="product-card"
          v-for="product in filteredProducts"
          :key="product.id"
          @click="goToDetail(product.id)"
        >
          <div class="product-img">
            <img :src="product.image" :alt="product.name" />
            <span
              v-if="product.badge"
              class="product-badge"
              :style="{ background: product.badgeColor || '#111' }"
            >
              {{ product.badge }}
            </span>
            <div class="product-overlay">
              <button
                class="overlay-cart-btn"
                @click.stop="cartStore.addToCart(product)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                Tambah ke Keranjang
              </button>
              <button class="overlay-detail-btn" @click.stop="goToDetail(product.id)">
                Lihat Detail
              </button>
            </div>
          </div>
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <p class="category-tag">{{ product.category }}</p>
            <p class="price">{{ formatPrice(product.price) }}</p>
          </div>
        </div>
      </transition-group>
    </section>
  </div>
</template>

<style scoped>
.page-container {
  padding: 8rem 4rem 4rem;
  max-width: 1300px;
  margin: 0 auto;
  min-height: 100vh;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-title {
  font-size: 3.5rem;
  font-weight: 900;
  color: var(--color-heading);
  margin-bottom: 1rem;
}

.page-title span {
  text-decoration: underline;
  text-decoration-color: currentColor;
  text-underline-offset: 8px;
}

.page-subtitle {
  font-size: 1.1rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.filter-bar {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.6rem 1.5rem;
  border: 2px solid #e4e4e7;
  background: var(--color-background);
  color: var(--color-text);
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover,
.filter-btn.active {
  background: #111;
  color: #fff;
  border-color: #111;
}

html.dark .filter-btn:hover,
html.dark .filter-btn.active {
  background: #fff;
  color: #111;
  border-color: #fff;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2.5rem;
}

.product-card {
  background: var(--color-background);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  border: 1px solid var(--color-border);
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 30px rgba(0, 0, 0, 0.1);
}

.product-img {
  position: relative;
  height: 340px;
  overflow: hidden;
  background: #f4f4f4;
}

.product-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.product-card:hover .product-img img {
  transform: scale(1.08);
}

/* Overlay with buttons */
.product-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.overlay-cart-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #111;
  color: white;
  border: none;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
}

.overlay-cart-btn:hover {
  background: #333;
  transform: scale(1.05);
}

.overlay-detail-btn {
  padding: 0.75rem 1.5rem;
  background: transparent;
  color: white;
  border: 2px solid white;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
}

.overlay-detail-btn:hover {
  background: white;
  color: #111;
}

.product-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  color: #fff;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  z-index: 2;
}

.product-info {
  padding: 1.2rem 1.5rem;
}

.product-info h3 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0 0 0.3rem;
}

.category-tag {
  font-size: 0.8rem;
  color: #888;
  margin: 0 0 0.5rem;
}

.price {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
