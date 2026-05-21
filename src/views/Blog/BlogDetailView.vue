<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { blogPosts } from '@/stores/blog'

const route = useRoute()
const router = useRouter()

const post = computed(() => blogPosts.find((p) => p.id === route.params.id))
</script>

<template>
  <article class="blog-detail-container" v-if="post">
    <!-- Back Button -->
    <button class="back-btn" @click="router.back()">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M19 12H5M12 5l-7 7 7 7" />
      </svg>
      Kembali ke Blog
    </button>

    <!-- Post Header -->
    <header class="post-header">
      <span class="post-category">{{ post.category }}</span>
      <h1 class="post-title">{{ post.title }}</h1>

      <div class="post-meta">
        <div class="author-info">
          <span class="author-label">Penulis:</span>
          <span class="author-name">{{ post.author }}</span>
        </div>
        <span class="meta-separator">|</span>
        <span class="post-date">{{ post.date }}</span>
        <span class="meta-separator">|</span>
        <span class="post-readtime">{{ post.readTime }}</span>
      </div>
    </header>

    <!-- Featured Image -->
    <div class="post-img-wrapper">
      <img :src="post.image" :alt="post.title" class="post-img" />
    </div>

    <!-- Post Content -->
    <div class="post-content-layout">
      <div class="post-body" v-html="post.content"></div>

      <!-- Premium CTA sidebar/section -->
      <aside class="post-sidebar">
        <div class="cta-card">
          <h3>Tampil Percaya Diri Bersama MENLY</h3>
          <p>
            Temukan kemeja kasual, celana chino premium, dan aksesoris elegan untuk menyempurnakan
            outfit harian Anda.
          </p>
          <RouterLink to="/collections" class="cta-link">Lihat Koleksi</RouterLink>
        </div>
      </aside>
    </div>
  </article>

  <!-- Not Found -->
  <div v-else class="not-found">
    <h2>Artikel tidak ditemukan</h2>
    <button class="back-btn" @click="router.push('/blog')">Kembali ke Blog</button>
  </div>
</template>

<style scoped>
.blog-detail-container {
  padding: 8rem 4rem 4rem;
  max-width: 1000px;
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

.post-header {
  text-align: center;
  margin-bottom: 3rem;
}

.post-category {
  font-size: 0.85rem;
  font-weight: 700;
  color: #e63946;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: inline-block;
  margin-bottom: 1rem;
}

.post-title {
  font-size: 2.8rem;
  font-weight: 900;
  color: var(--color-heading);
  line-height: 1.25;
  margin: 0 0 1.5rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.post-meta {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  color: #777;
  font-size: 0.9rem;
  flex-wrap: wrap;
}

.author-info {
  display: flex;
  gap: 0.3rem;
}

.author-label {
  color: #999;
}

.author-name {
  font-weight: 600;
  color: var(--color-text);
}

.meta-separator {
  color: #ddd;
}

.post-img-wrapper {
  width: 100%;
  border-radius: 24px;
  overflow: hidden;
  margin-bottom: 4rem;
  aspect-ratio: 16/9;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.post-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.post-content-layout {
  display: grid;
  grid-template-columns: 2.2fr 1fr;
  gap: 4rem;
  align-items: start;
}

.post-body {
  font-size: 1.1rem;
  color: var(--color-text);
  line-height: 1.8;
}

/* Deep selection for rich dynamic content styles */
.post-body :deep(p) {
  margin-bottom: 1.8rem;
  opacity: 0.9;
}

.post-body :deep(h3) {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-heading);
  margin: 2.5rem 0 1rem;
}

.post-body :deep(strong) {
  font-weight: 700;
  color: var(--color-heading);
}

.post-body :deep(ul) {
  margin-bottom: 2rem;
  padding-left: 1.5rem;
}

.post-body :deep(li) {
  margin-bottom: 0.8rem;
  opacity: 0.9;
}

.post-sidebar {
  position: sticky;
  top: 7rem;
}

.cta-card {
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
}

html.dark .cta-card {
  background: #181818;
}

.cta-card h3 {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--color-heading);
  margin: 0 0 1rem;
  line-height: 1.4;
}

.cta-card p {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.6;
  margin: 0 0 1.5rem;
}

.cta-link {
  display: block;
  padding: 0.8rem 1.5rem;
  background: var(--color-text);
  color: var(--color-background);
  text-decoration: none;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.95rem;
  transition: opacity 0.3s;
}

.cta-link:hover {
  opacity: 0.9;
}

.not-found {
  padding: 10rem 2rem;
  text-align: center;
  min-height: 100vh;
}

@media (max-width: 1024px) {
  .blog-detail-container {
    padding: 8rem 2rem 4rem;
  }
}

@media (max-width: 768px) {
  .post-title {
    font-size: 2.2rem;
  }

  .post-content-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .post-sidebar {
    position: static;
  }
}
</style>
