<script setup lang="ts">
import { ref, watch } from 'vue'

// Define the metadata props
const props = defineProps<{
  author: any
  date: any
  category: any
  likes: any
  commentCount: any
}>()

// Format the date string for display
const formattedDate = ref('')
watch(
  () => props.date,
  (newDate) => {
    const d = new Date(newDate)
    formattedDate.value =
      d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  },
  { immediate: true },
)

// Determine popularity badge
const popularityLabel = ref('')
watch(
  () => props.likes,
  (newLikes) => {
    if (newLikes > 50) {
      popularityLabel.value = '🔥 Hot'
    } else if (newLikes > 30) {
      popularityLabel.value = '⭐ Popular'
    } else {
      popularityLabel.value = ''
    }
  },
  { immediate: true },
)
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px; margin-top: 8px; font-size: 13px; color: #999">
    <span>✍️ {{ author }}</span>
    <span>📅 {{ formattedDate }}</span>
    <span style="background: #e8f5e9; color: #42b883; padding: 2px 8px; border-radius: 10px; font-size: 11px">
      {{ category }}
    </span>
    <span>❤️ {{ likes }}</span>
    <span>💬 {{ commentCount }}</span>
    <span v-if="popularityLabel" style="font-size: 11px">{{ popularityLabel }}</span>
  </div>
</template>

<style scoped></style>
