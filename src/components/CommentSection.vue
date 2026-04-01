<script setup lang="ts">
import { ref } from 'vue'

// Comment section props
const props = defineProps<{
  comments: any
  postId: any
  postTitle: any
  postAuthor: any
}>()

const sortOrder = ref('newest')

function sortedComments() {
  if (sortOrder.value === 'newest') {
    return props.comments.sort((a: any, b: any) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  } else {
    return props.comments.sort((a: any, b: any) =>
      new Date(a.date).getTime() - new Date(b.date).getTime()
    )
  }
}

function deleteComment(index: any) {
  props.comments.splice(index, 1)
}
</script>

<template>
  <div style="margin-top: 20px">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px">
      <h3 style="margin: 0; color: #2c3e50">
        Comments ({{ comments.length }})
      </h3>
      <select
        v-model="sortOrder"
        style="padding: 6px 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 13px; background: white"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>

    <div v-if="comments.length === 0" style="text-align: center; padding: 24px; color: #999; background: white; border-radius: 8px">
      No comments yet. Be the first to comment!
    </div>

    <div style="display: flex; flex-direction: column; gap: 12px">
      <div
        v-for="(comment, index) in sortedComments()"
        style="background: white; border-radius: 8px; padding: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.08)"
      >
        <div style="display: flex; justify-content: space-between; align-items: center">
          <div>
            <span style="font-weight: 600; color: #2c3e50">{{ comment.author }}</span>
            <span style="color: #bbb; font-size: 12px; margin-left: 8px">{{ comment.date }}</span>
          </div>
          <button
            @click="deleteComment(index)"
            style="background: none; border: none; color: #e74c3c; cursor: pointer; font-size: 12px"
          >
            🗑️ Delete
          </button>
        </div>
        <p style="margin: 8px 0 0 0; color: #555; font-size: 14px">{{ comment.text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
