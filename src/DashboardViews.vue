<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { collectionProducts, accessoryProducts } from '@/stores/products'

const cartStore = useCartStore()

const bestSellerCollections = computed(() => {
  return collectionProducts.filter((p) => p.badge === 'Best Seller').slice(0, 3)
})

const bestSellerAccessories = computed(() => {
  return accessoryProducts.filter((p) => p.badge === 'Best Seller').slice(0, 3)
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)
}
</script>

<template>
  <section class="hero">
    <div class="hero-left">
      <p class="badge">New Collection 2025</p>
      <h1 class="title">Style That <span>Defines</span> You</h1>
      <p class="desc">
        Temukan koleksi pakaian pria modern yang nyaman, stylish, dan berkualitas tinggi.
        Tampil percaya diri setiap hari bersama MENLY.
      </p>
      <div class="buttons">
        <a href="#" class="btn-primary">Shop Now</a>
        <a href="#" class="btn-secondary">Lihat Koleksi</a>
      </div>
      <div class="stats">
        <div class="stat">
          <h3>500+</h3>
          <p>Produk</p>
        </div>
        <div class="divider"></div>
        <div class="stat">
          <h3>20K+</h3>
          <p>Pelanggan</p>
        </div>
        <div class="divider"></div>
        <div class="stat">
          <h3>4.9⭐</h3>
          <p>Rating</p>
        </div>
      </div>
    </div>
    <div class="hero-right">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600" alt="MENLY Fashion" />
      </div>
    </div>
  </section>

  <!-- Collections Section -->
  <section class="collections" id="collections">
    <div class="section-header">
      <h2 class="section-title">New <span>Collections</span></h2>
      <p class="section-subtitle">Jelajahi berbagai pilihan baju dan celana modern untuk gaya terbaikmu setiap hari.</p>
    </div>
    
    <div class="product-grid">
      <div v-for="product in bestSellerCollections" :key="product.id" class="product-card">
        <div class="product-img">
          <img :src="product.image" :alt="product.name" />
          <span v-if="product.badge" class="product-badge" :style="{ background: product.badgeColor }">{{ product.badge }}</span>
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="price">{{ formatPrice(product.price) }}</p>
          <button class="add-to-cart-btn" @click.stop="cartStore.addToCart(product)">+ Keranjang</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Accessories Section -->
  <section class="accessories" id="accessories">
    <div class="section-header">
      <h2 class="section-title">Exclusive <span>Accessories</span></h2>
      <p class="section-subtitle">Sempurnakan penampilanmu dengan aksesoris pilihan premium kami.</p>
    </div>
    
    <div class="product-grid">
      <div v-for="product in bestSellerAccessories" :key="product.id" class="product-card">
        <div class="product-img">
          <img :src="product.image" :alt="product.name" />
          <span v-if="product.badge" class="product-badge" :style="{ background: product.badgeColor }">{{ product.badge }}</span>
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="price">{{ formatPrice(product.price) }}</p>
          <button class="add-to-cart-btn" @click.stop="cartStore.addToCart(product)">+ Keranjang</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6rem 8rem;
  background: #fff;
  gap: 4rem;
}

.hero-left {
  flex: 1;
  max-width: 550px;
}

.badge {
  display: inline-block;
  background: #f0f0f0;
  color: #333;
  padding: 0.4rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  letter-spacing: 1px;
}

.title {
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1.15;
  color: #111;
  margin: 0 0 1.5rem;
}

.title span {
  color: #111;
  text-decoration: underline;
  text-decoration-color: #111;
  text-underline-offset: 6px;
}

.desc {
  font-size: 1rem;
  color: #666;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.buttons {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.btn-primary {
  padding: 0.9rem 2.5rem;
  background: #111;
  color: #fff;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  transition: background 0.3s;
}

.btn-primary:hover {
  background: #333;
}

.btn-secondary {
  padding: 0.9rem 2.5rem;
  border: 2px solid #111;
  color: #111;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  transition: all 0.3s;
}

.btn-secondary:hover {
  background: #111;
  color: #fff;
}

.stats {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.stat h3 {
  font-size: 1.8rem;
  font-weight: 800;
  color: #111;
  margin: 0;
}

.stat p {
  font-size: 0.85rem;
  color: #888;
  margin: 0.2rem 0 0;
}

.divider {
  width: 1px;
  height: 40px;
  background: #ddd;
}

.hero-right {
  flex: 1;
  display: flex;
  justify-content: center;
}

.image-wrapper {
  position: relative;
  width: 420px;
  height: 520px;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
}

/* ================== PRODUCT SECTIONS ================== */
.collections, .accessories {
  padding: 6rem 8rem;
  background: #fdfdfd;
}

.accessories {
  background: #f9f9f9;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.8rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 1rem;
}

.section-title span {
  text-decoration: underline;
  text-decoration-color: #111;
  text-underline-offset: 6px;
}

.section-subtitle {
  font-size: 1rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.08);
}

.product-img {
  position: relative;
  height: 350px;
  overflow: hidden;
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

.product-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #111;
  color: #fff;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.product-info {
  padding: 1.5rem;
  text-align: center;
}

.product-info h3 {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0 0 0.5rem;
}

.price {
  font-size: 1.05rem;
  font-weight: 600;
  color: #888;
  margin: 0 0 1rem;
}

.add-to-cart-btn {
  width: 100%;
  padding: 0.6rem;
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-to-cart-btn:hover {
  background: var(--color-text);
  color: var(--color-background);
}

/* Fix product card colors in dark mode */
html.dark .product-card {
  background: #181818;
  border: 1px solid #333;
}

html.dark .collections, html.dark .accessories {
  background: #111;
}

html.dark .accessories {
  background: #151515;
}

html.dark .hero {
  background: #111;
}

html.dark .title, html.dark .section-title, html.dark .stat h3 {
  color: #fff;
}

html.dark .title span, html.dark .section-title span {
  text-decoration-color: #fff;
}
</style>
