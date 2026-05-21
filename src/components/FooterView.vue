<script setup lang="ts">
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()

const blogs = [
  {
    id: 'tips-kemeja-kasual',
    title: '5 Tips Memilih Kemeja Kasual Pria yang Pas',
    date: '15 Mei 2026'
  },
  {
    id: 'paduan-celana-chino',
    title: 'Padu Padan Celana Chino untuk Tampilan Semi-Formal',
    date: '10 Mei 2026'
  }
]
</script>

<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- Col 1: Logo & Address -->
      <div class="footer-col brand-col">
        <RouterLink to="/" class="footer-logo">MENLY.</RouterLink>
        <p class="brand-tagline">Style That Defines You. Koleksi pakaian pria modern dan premium dengan kenyamanan maksimal.</p>
        
        <div class="location-info">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="loc-icon"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <div class="loc-text">
            <strong>MENLY Flagship Store</strong><br>
            Jl. Senopati No. 45, Kebayoran Baru,<br>
            Jakarta Selatan, DKI Jakarta 12190
          </div>
        </div>
      </div>

      <div class="footer-col links-col">
        <h4 class="footer-heading">Navigasi</h4>
        <ul class="footer-links">
          <li><RouterLink to="/">Home</RouterLink></li>
          <li><RouterLink to="/about">About</RouterLink></li>
          <li><RouterLink to="/collections">Collections</RouterLink></li>
          <li><RouterLink to="/accessories">Accessories</RouterLink></li>
          <li><RouterLink to="/blog">Blog</RouterLink></li>
        </ul>
      </div>

      <div class="footer-col blog-col">
        <h4 class="footer-heading">Blog Terbaru</h4>
        <div class="blog-list">
          <div v-for="blog in blogs" :key="blog.id" class="blog-item">
            <RouterLink :to="'/blog/' + blog.id" class="blog-title">{{ blog.title }}</RouterLink>
            <span class="blog-date">{{ blog.date }}</span>
          </div>
        </div>
      </div>

      <!-- Col 4: Contact / Socials -->
      <div class="footer-col contact-col">
        <h4 class="footer-heading">Hubungi Kami</h4>
        <p class="contact-text">Ada pertanyaan? Hubungi customer support kami yang siap membantu.</p>
        <div class="contact-details">
          <p>Email: support@menly.com</p>
          <p>WhatsApp: +62 812-3456-7890</p>
        </div>
      </div>
    </div>

    <!-- Bottom Row: Copyright -->
    <div class="footer-bottom">
      <div class="bottom-container">
        <p>&copy; {{ currentYear }} MENLY. All rights reserved.</p>
        <div class="social-links">
          <a href="#" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="#" aria-label="Twitter">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #111;
  color: #fff;
  padding: 5rem 0 0;
  border-top: 1px solid #222;
  margin-top: auto;
}

html.dark .footer {
  background: #0d0d0d;
  border-top: 1px solid #1a1a1a;
}

.footer-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 4rem 4rem;
  display: grid;
  grid-template-columns: 2fr 1fr 1.5fr 1fr;
  gap: 4rem;
}

.footer-col {
  display: flex;
  flex-direction: column;
}

.footer-logo {
  font-size: 1.8rem;
  font-weight: 900;
  color: #fff;
  text-decoration: none;
  margin-bottom: 1.2rem;
  letter-spacing: 1px;
}

.brand-tagline {
  font-size: 0.95rem;
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.location-info {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.loc-icon {
  color: #e63946;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.loc-text {
  font-size: 0.9rem;
  color: #ccc;
  line-height: 1.6;
}

.footer-heading {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.footer-links a {
  color: #aaa;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: #fff;
}

.blog-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.blog-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.blog-title {
  color: #ccc;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.4;
  transition: color 0.3s;
}

.blog-title:hover {
  color: #fff;
}

.blog-date {
  font-size: 0.8rem;
  color: #777;
}

.contact-text {
  font-size: 0.95rem;
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.contact-details p {
  font-size: 0.9rem;
  color: #ccc;
  margin: 0.4rem 0;
}

.footer-bottom {
  border-top: 1px solid #222;
  padding: 2rem 0;
  background: #0a0a0a;
}

html.dark .footer-bottom {
  border-top: 1px solid #1a1a1a;
  background: #050505;
}

.bottom-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.bottom-container p {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
}

.social-links {
  display: flex;
  gap: 1.2rem;
}

.social-links a {
  color: #aaa;
  transition: color 0.3s, transform 0.2s;
  display: flex;
  align-items: center;
}

.social-links a:hover {
  color: #fff;
  transform: translateY(-2px);
}

@media (max-width: 1024px) {
  .footer-container {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    padding: 0 2rem 3rem;
  }
  .bottom-container {
    padding: 0 2rem;
  }
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
  .bottom-container {
    flex-direction: column;
    text-align: center;
  }
}
</style>
