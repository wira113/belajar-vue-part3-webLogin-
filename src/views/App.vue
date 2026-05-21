<script setup lang="ts">
import Navbar from '@/components/NavbarView.vue'
import FooterView from '@/components/FooterView.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app-layout">
    <Navbar />
    <main class="main-content">
      <RouterView />
    </main>
    <FooterView />
  </div>
</template>

<style>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}
</style>
