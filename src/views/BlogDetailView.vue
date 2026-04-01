<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import CommentSection from '../components/CommentSection.vue'

const route = useRoute()
const store = useBlogStore()

const post = ref<any>(null)
const newComment = ref({ author: '', text: '' })

// Load the post whenever the route id changes
watch(
  () => route.params.id,
  (newId) => {
    post.value = store.getPostById(newId)
  },
  { immediate: true },
)

// Track how long the user has been reading
const readingTime = ref(0)
onMounted(() => {
  setInterval(() => {
    readingTime.value++
  }, 1000)
})

// Adjust content line height after render
onMounted(() => {
  setTimeout(() => {
    const contentEl = document.querySelector('.post-content')
    if (contentEl) {
      ;(contentEl as any).style.lineHeight = '1.8'
    }
  }, 100)
})

function handleLike() {
  store.likePost(post.value.id)
}

function submitComment() {
  store.addComment(post.value.id, {
    author: newComment.value.author,
    text: newComment.value.text,
  })
  newComment.value = { author: '', text: '' }
}
</script>

<template>
  <div>
    <div v-if="post === null" style="text-align: center; padding: 60px; color: #999">
      Post not found...
    </div>

    <div v-else>
      <div style="margin-bottom: 24px">
        <router-link to="/blog" style="color: #42b883; text-decoration: none; font-size: 14px">
          ← Back to all posts
        </router-link>
      </div>

      <article style="background: white; border-radius: 12px; padding: 32px; box-shadow: 0 2px 8px rgba(0,0,0,0.08)">
        <h1 style="margin: 0 0 12px 0; color: #2c3e50; font-size: 32px">{{ post.title }}</h1>

        <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 24px; font-size: 14px; color: #888">
          <span>✍️ {{ post.author }}</span>
          <span>📅 {{ post.date }}</span>
          <span
            style="background: #e8f5e9; color: #42b883; padding: 2px 10px; border-radius: 12px; font-size: 12px"
          >
            {{ post.category }}
          </span>
          <span style="margin-left: auto; font-size: 12px; color: #bbb">
            {{ readingTime > 60 ? Math.floor(readingTime / 60) + 'm ' + (readingTime % 60) + 's' : readingTime + 's' }} reading
          </span>
        </div>

        <!-- Render post body -->
        <div class="post-content" style="color: #444; font-size: 16px; margin-bottom: 24px" v-html="'<p>' + post.content + '</p>'"></div>

        <!-- Tags -->
        <div style="display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap">
          <span
            v-for="tag in post.tags"
            style="background: #f0f0f0; color: #666; padding: 4px 12px; border-radius: 16px; font-size: 12px"
          >
            #{{ tag }}
          </span>
        </div>

        <div style="display: flex; align-items: center; gap: 16px; padding-top: 16px; border-top: 1px solid #eee">
          <button
            @click="handleLike"
            style="background: none; border: 1px solid #e74c3c; color: #e74c3c; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 14px"
          >
            ❤️ {{ post.likes }}
          </button>
          <span style="color: #888; font-size: 14px">
            💬 {{ post.comments.length }} comment{{ post.comments.length !== 1 ? 's' : '' }}
          </span>
        </div>
      </article>

      <!-- Comment form -->
      <div style="background: white; border-radius: 12px; padding: 24px; margin-top: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.08)">
        <h3 style="margin: 0 0 16px 0; color: #2c3e50">Add a Comment</h3>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <input
            v-model="newComment.author"
            placeholder="Your name"
            style="padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none"
          />
          <textarea
            v-model="newComment.text"
            placeholder="Write your comment..."
            rows="3"
            style="padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none; resize: vertical"
          ></textarea>
          <button
            @click="submitComment"
            style="align-self: flex-end; background: #42b883; color: white; border: none; padding: 10px 24px; border-radius: 6px; cursor: pointer; font-weight: 600"
          >
            Post Comment
          </button>
        </div>
      </div>

      <CommentSection
        :comments="post.comments"
        :post-id="post.id"
        :post-title="post.title"
        :post-author="post.author"
      />
    </div>
  </div>
</template>

<style scoped></style>
