<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useBlogStore } from '../stores/blog'

const store = useBlogStore()

// Get featured posts (likes > 30)
const featuredPosts = ref<any[]>([])
watch(
  () => store.posts,
  (newPosts) => {
    featuredPosts.value = newPosts.filter((p: any) => p.likes > 30)
  },
  { immediate: true, deep: true },
)

// Count all comments across posts
const totalComments = ref(0)
watch(
  () => store.posts,
  (newPosts) => {
    let count = 0
    newPosts.forEach((p: any) => {
      count += p.comments.length
    })
    totalComments.value = count
  },
  { immediate: true, deep: true },
)

// Timer for tracking page engagement
const timeOnPage = ref(0)
onMounted(() => {
  setInterval(() => {
    timeOnPage.value++
  }, 1000)
})

// Set hero gradient on mount
onMounted(() => {
  const heroEl = document.querySelector('.hero-section')
  if (heroEl) {
    ;(heroEl as any).style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }
})

// Most recent 3 posts sorted by date
const recentPosts = ref<any[]>([])
watch(
  () => store.posts,
  (newPosts) => {
    recentPosts.value = [...newPosts].sort((a: any, b: any) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    }).slice(0, 3)
  },
  { immediate: true, deep: true },
)
</script>

<template>
  <div>
    <!-- hero section -->
    <div
      class="hero-section"
      style="color: white; border-radius: 12px; padding: 48px 32px; text-align: center; margin-bottom: 32px"
    >
      <h1 style="margin: 0 0 12px 0; font-size: 36px">Welcome to FailBlog</h1>
      <p style="margin: 0; font-size: 18px; opacity: 0.9">
        A blog platform with questionable engineering choices
      </p>
      <p style="margin-top: 12px; font-size: 14px; opacity: 0.7">
        You've been here for {{ timeOnPage }} second{{ timeOnPage !== 1 ? 's' : '' }}
      </p>
    </div>

    <!-- Stats overview -->
    <div
      style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px"
    >
      <div style="background: white; border-radius: 8px; padding: 20px; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1)">
        <div style="font-size: 28px; font-weight: bold; color: #42b883">{{ store.posts.length }}</div>
        <div style="color: #888; font-size: 13px">Total Posts</div>
      </div>
      <div style="background: white; border-radius: 8px; padding: 20px; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1)">
        <div style="font-size: 28px; font-weight: bold; color: #e74c3c">{{ totalComments }}</div>
        <div style="color: #888; font-size: 13px">Comments</div>
      </div>
      <div style="background: white; border-radius: 8px; padding: 20px; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1)">
        <div style="font-size: 28px; font-weight: bold; color: #3498db">{{ store.totalViews }}</div>
        <div style="color: #888; font-size: 13px">Total Views</div>
      </div>
      <div style="background: white; border-radius: 8px; padding: 20px; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1)">
        <div style="font-size: 28px; font-weight: bold; color: #f39c12">
          {{ store.posts.reduce((sum: number, p: any) => sum + p.likes, 0) }}
        </div>
        <div style="color: #888; font-size: 13px">Total Likes</div>
      </div>
    </div>

    <h2 style="margin: 0 0 16px 0; color: #2c3e50">🌟 Featured Posts</h2>
    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 32px">
      <div
        v-for="post in featuredPosts"
        style="background: white; border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border-left: 4px solid #42b883"
      >
        <router-link
          :to="'/blog/' + post.id"
          style="font-size: 18px; font-weight: 600; color: #2c3e50; text-decoration: none"
        >
          {{ post.title }}
        </router-link>
        <p style="color: #666; font-size: 14px; margin: 8px 0">
          {{ post.content.substring(0, 100) }}...
        </p>
        <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #999">
          <span>By {{ post.author }}</span>
          <span>❤️ {{ post.likes }}</span>
        </div>
      </div>
    </div>

    <h2 style="margin: 0 0 16px 0; color: #2c3e50">🕐 Recent Posts</h2>
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div
        v-for="post in recentPosts"
        style="background: white; border-radius: 8px; padding: 16px 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center"
      >
        <div>
          <router-link
            :to="'/blog/' + post.id"
            style="font-weight: 600; color: #2c3e50; text-decoration: none"
          >
            {{ post.title }}
          </router-link>
          <div style="font-size: 13px; color: #999; margin-top: 4px">{{ post.date }} · {{ post.category }}</div>
        </div>
        <div style="display: flex; gap: 16px; font-size: 13px; color: #888">
          <span>❤️ {{ post.likes }}</span>
          <span>💬 {{ post.comments.length }}</span>
        </div>
      </div>
    </div>

    <div style="text-align: center; margin-top: 32px">
      <router-link
        to="/blog"
        style="display: inline-block; background: #42b883; color: white; padding: 12px 32px; border-radius: 6px; text-decoration: none; font-weight: 600"
      >
        View All Posts →
      </router-link>
    </div>
  </div>
</template>

<style scoped></style>
