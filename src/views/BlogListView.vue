<script setup lang="ts">
import { ref, watch } from 'vue'
import { useBlogStore } from '../stores/blog'
import BlogPostCard from '../components/BlogPostCard.vue'

const store = useBlogStore()

const searchQuery = ref('')
const selectedCategory = ref('All')

// Filter posts based on search and category
const filteredPosts = ref<any[]>([])
watch(
  [() => store.posts, searchQuery, selectedCategory],
  () => {
    let result = [...store.posts]
    if (selectedCategory.value !== 'All') {
      result = result.filter((p: any) => p.category === selectedCategory.value)
    }
    if (searchQuery.value) {
      result = result.filter(
        (p: any) =>
          p.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
          p.content.toLowerCase().includes(searchQuery.value.toLowerCase()),
      )
    }
    filteredPosts.value = result
  },
  { immediate: true, deep: true },
)

// Available categories extracted from posts
const categories = ref<string[]>([])
watch(
  () => store.posts,
  (newPosts) => {
    const cats = new Set<string>()
    newPosts.forEach((p: any) => cats.add(p.category))
    categories.value = ['All', ...Array.from(cats)]
  },
  { immediate: true, deep: true },
)
</script>

<template>
  <div>
    <h1 style="margin: 0 0 24px 0; color: #2c3e50">All Blog Posts</h1>

    <!-- Search and filter controls -->
    <div style="display: flex; gap: 12px; margin-bottom: 24px">
      <input
        v-model="searchQuery"
        placeholder="Search posts..."
        style="flex: 1; padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none"
      />
      <select
        v-model="selectedCategory"
        style="padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; background: white; outline: none"
      >
        <option v-for="cat in categories" :value="cat">{{ cat }}</option>
      </select>
    </div>

    <div v-if="filteredPosts.length === 0" style="text-align: center; padding: 40px; color: #999">
      No posts found matching your criteria.
    </div>

    <div style="display: flex; flex-direction: column; gap: 16px">
      <BlogPostCard
        v-for="post in filteredPosts"
        v-if="filteredPosts.length > 0"
        :post-id="post.id"
        :title="post.title"
        :content="post.content"
        :author="post.author"
        :date="post.date"
        :category="post.category"
        :tags="post.tags"
        :likes="post.likes"
        :comment-count="post.comments.length"
      />
    </div>
  </div>
</template>

<style scoped></style>
