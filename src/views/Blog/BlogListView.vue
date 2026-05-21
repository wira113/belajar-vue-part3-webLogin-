<script setup lang="ts">
import { useRouter } from 'vue-router'
import { blogPosts } from '@/stores/blog'

const router = useRouter()

const goToDetail = (id: string) => {
  router.push(`/blog/${id}`)
}
</script>

<template>
  <div class="blog-page-container">
    <div class="page-header">
      <h1 class="page-title">MENLY <span> BLOG</span></h1>
      <p class="page-subtitle">
        Temukan inspirasi gaya busana, tips berpakaian, panduan padu padan, dan tren aksesoris pria
        modern paling update.
      </p>
    </div>

    <!-- Blog Grid -->
    <div class="blog-grid">
      <article
        v-for="post in blogPosts"
        :key="post.id"
        class="blog-card"
        @click="goToDetail(post.id)"
      >
        <div class="blog-img-wrapper">
          <img :src="post.image" :alt="post.title" class="blog-img" />
          <span class="blog-category">{{ post.category }}</span>
        </div>

        <div class="blog-card-content">
          <div class="blog-meta">
            <span class="blog-author">{{ post.author }}</span>
            <span class="meta-dot"></span>
            <span class="blog-date">{{ post.date }}</span>
          </div>

          <h2 class="blog-title">{{ post.title }}</h2>
          <p class="blog-excerpt">{{ post.excerpt }}</p>

          <div class="blog-footer">
            <span class="read-time">{{ post.readTime }}</span>
            <button class="read-more-btn">
              Baca Artikel
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="arrow-icon"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.blog-page-container {
  padding: 8rem 4rem 4rem;
  max-width: 1300px;
  margin: 0 auto;
  min-height: 100vh;
}

.page-header {
  text-align: center;
  margin-bottom: 4rem;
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

.blog-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.blog-card {
  background: var(--color-background);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  border: 1px solid var(--color-border);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.4s ease;
}

.blog-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
}

.blog-img-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
  background: #f4f4f4;
}

.blog-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.blog-card:hover .blog-img {
  transform: scale(1.05);
}

.blog-category {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #111;
  padding: 0.3rem 0.8rem;
  border-radius: 50px;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

html.dark .blog-category {
  background: rgba(17, 17, 17, 0.95);
  color: #fff;
}

.blog-card-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.blog-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: #888;
  margin-bottom: 0.6rem;
}

.meta-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #ccc;
}

.blog-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--color-heading);
  line-height: 1.35;
  margin: 0 0 0.8rem;
  transition: color 0.3s;
}

.blog-card:hover .blog-title {
  color: #e63946;
}

.blog-excerpt {
  font-size: 0.85rem;
  color: #666;
  line-height: 1.5;
  margin: 0 0 1.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.blog-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

.read-time {
  font-size: 0.75rem;
  color: #888;
  font-weight: 500;
}

.read-more-btn {
  background: none;
  border: none;
  color: var(--color-text);
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0;
  transition: gap 0.3s;
}

.read-more-btn:hover {
  gap: 0.5rem;
}

.arrow-icon {
  transition: transform 0.3s;
}

.read-more-btn:hover .arrow-icon {
  transform: translateX(2px);
}

@media (max-width: 1400px) {
  .blog-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 1024px) {
  .blog-page-container {
    padding: 8rem 2rem 4rem;
  }
  .blog-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .blog-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
