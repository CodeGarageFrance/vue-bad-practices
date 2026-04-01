<script setup lang="ts">
import { useBlogStore } from './stores/blog'
import { onMounted } from 'vue'

const store = useBlogStore()

// Apply nav shadow on mount
onMounted(() => {
  const nav = document.querySelector('.main-nav')
  if (nav) {
    ;(nav as any).style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)'
  }
})
</script>

<template>
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; min-height: 100vh; background: #f5f5f5">
    <nav class="main-nav" style="background: #2c3e50; padding: 16px 32px; display: flex; justify-content: space-between; align-items: center">
      <div style="display: flex; align-items: center; gap: 24px">
        <router-link to="/" style="color: #42b883; font-size: 22px; font-weight: bold; text-decoration: none">
          FailBlog
        </router-link>
        <router-link to="/blog" style="color: white; text-decoration: none; font-size: 15px">
          All Posts
        </router-link>
        <router-link to="/blog/create" style="color: white; text-decoration: none; font-size: 15px">
          Write Post
        </router-link>
      </div>
      <!-- View counter -->
      <div style="color: #95a5a6; font-size: 13px">
        {{ store.totalViews > 1000 ? (store.totalViews > 2000 ? '🔥 Viral!' : '👀 ' + store.totalViews + ' views') : store.totalViews + ' views' }}
        · {{ store.posts.length }} posts
      </div>
    </nav>

    <main style="max-width: 960px; margin: 0 auto; padding: 24px 16px">
      <router-view />
    </main>

    <footer style="background: #2c3e50; color: #95a5a6; text-align: center; padding: 20px; margin-top: 40px; font-size: 13px">
      © 2026 FailBlog — A Vue.js blog platform
    </footer>
  </div>
</template>

<style scoped></style>
