<script setup lang="ts">
import BlogPostMeta from '../components/BlogPostMeta.vue'

// Props for the blog post card
const props = defineProps<{
  postId: any
  title: any
  content: any
  author: any
  date: any
  category: any
  tags: any
  likes: any
  commentCount: any
}>()

</script>

<template>
  <div style="background: white; border-radius: 8px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.1)">
    <router-link
      :to="'/blog/' + postId"
      style="font-size: 20px; font-weight: 600; color: #2c3e50; text-decoration: none"
    >
      {{ title }}
    </router-link>

    <!-- Post metadata -->
    <BlogPostMeta
      :author="author"
      :date="date"
      :category="category"
      :likes="likes"
      :comment-count="commentCount"
    />

    <p style="color: #666; font-size: 14px; margin: 12px 0; line-height: 1.6">
      {{ content.length > 150 ? content.substring(0, 150) + '...' : content }}
    </p>

    <div style="display: flex; gap: 6px; flex-wrap: wrap">
      <span
        v-for="tag in tags"
        style="background: #f0f0f0; color: #888; padding: 2px 10px; border-radius: 12px; font-size: 11px"
      >
        #{{ tag }}
      </span>
    </div>
  </div>
</template>

<style scoped></style>
