<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import LoginModal from '@/views/Login/LoginModalView.vue'
import CartSidebar from '@/components/CartSidebar.vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const showModal = ref(false)
const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true')

const logout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('userEmail')
  isLoggedIn.value = false
}

const handleCloseModal = () => {
  showModal.value = false
  isLoggedIn.value = localStorage.getItem('isLoggedIn') === 'true'
}

// Dark Mode Logic
const isDarkMode = ref(localStorage.getItem('theme') === 'dark')

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// Initialize theme on mount
if (isDarkMode.value) {
  document.documentElement.classList.add('dark')
}
</script>

<template>
  <nav class="navbar">
    <!-- Left: Logo -->
    <RouterLink to="/" class="logo">MENLY.</RouterLink>

    <!-- Center: Main Navigation -->
    <div class="nav-links">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/collections">Collections</RouterLink>
      <RouterLink to="/accessories">Accessories</RouterLink>
      <RouterLink to="/blog">Blog</RouterLink>
    </div>

    <!-- Right: Actions (Theme, Cart, Login/Logout) -->
    <div class="nav-actions">
      <button
        class="icon-btn"
        @click="toggleDarkMode"
        :title="isDarkMode ? 'Light Mode' : 'Dark Mode'"
      >
        <svg
          v-if="isDarkMode"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="5" />
          <path
            d="M12 1v2m0 18v2M4.2 4.2l1.4 1.4m12.8 12.8l1.4 1.4M1 12h2m18 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>

      <div class="cart-icon-container" @click="cartStore.toggleCart">
        <button class="icon-btn" title="Keranjang">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </button>
        <span v-if="cartStore.totalItems > 0" class="cart-badge">{{ cartStore.totalItems }}</span>
      </div>

      <button v-if="!isLoggedIn" class="btn-login" @click="showModal = true">Login</button>
      <button v-else class="btn-logout" @click="logout">Logout</button>
    </div>
  </nav>

  <CartSidebar />

  <LoginModal v-if="showModal" @close="handleCloseModal" />
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 1.2rem 8rem;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  z-index: 100;
  transition: all 0.3s ease;
}

.logo {
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--color-text);
  text-decoration: none;
  justify-self: start;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2.5rem;
  justify-self: center;
}

.nav-links a {
  color: var(--color-text);
  text-decoration: none;
  font-weight: 500;
  opacity: 0.7;
  font-size: 0.95rem;
  transition: all 0.3s;
}

.nav-links a:hover {
  opacity: 1;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  justify-self: end;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
  color: var(--color-text);
}

.icon-btn:hover {
  transform: scale(1.1);
}

.cart-icon-container {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.cart-badge {
  position: absolute;
  top: 0;
  right: 0;
  background: #e53e3e;
  color: white;
  font-size: 0.7rem;
  font-weight: bold;
  padding: 0.1rem 0.4rem;
  border-radius: 50px;
  transform: translate(25%, -25%);
}

.btn-login {
  padding: 0.6rem 1.5rem;
  background: #111;
  color: white;
  border: none;
  border-radius: 50px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-login:hover {
  background: #333;
}

.btn-logout {
  padding: 0.6rem 1.5rem;
  background: var(--color-background);
  color: var(--color-text);
  border: 2px solid var(--color-text);
  border-radius: 50px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-logout:hover {
  background: var(--color-text);
  color: var(--color-background);
}

/* Adjustments for dark mode */
html.dark .navbar {
  background: var(--color-background);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

html.dark .btn-login {
  background: #fff;
  color: #111;
}

html.dark .btn-login:hover {
  background: #ddd;
}

/* Responsive adjustment */
@media (max-width: 1024px) {
  .navbar {
    padding: 1.2rem 4rem;
  }
}

@media (max-width: 768px) {
  .navbar {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
  .nav-links {
    gap: 1.5rem;
  }
}
</style>
