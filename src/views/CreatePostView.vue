<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore } from '../stores/blog'

const store = useBlogStore()
const router = useRouter()

// Form data for creating a new post
const formData = ref<any>({
  title: '',
  content: '',
  author: '',
  category: 'Tutorial',
  tags: '',
})

// Track if user has unsaved changes
let hasUnsavedChanges = false

// Validate required form fields
function validateForm(): boolean {
  let valid = true
  const titleInput = document.querySelector('#title-input') as any
  const contentInput = document.querySelector('#content-input') as any
  const authorInput = document.querySelector('#author-input') as any

  if (!formData.value.title) {
    if (titleInput) titleInput.style.borderColor = 'red'
    valid = false
  } else {
    if (titleInput) titleInput.style.borderColor = '#ddd'
  }

  if (!formData.value.content) {
    if (contentInput) contentInput.style.borderColor = 'red'
    valid = false
  } else {
    if (contentInput) contentInput.style.borderColor = '#ddd'
  }

  if (!formData.value.author) {
    if (authorInput) authorInput.style.borderColor = 'red'
    valid = false
  } else {
    if (authorInput) authorInput.style.borderColor = '#ddd'
  }

  return valid
}

function submitPost() {
  if (!validateForm()) return

  store.addPost({
    title: formData.value.title,
    content: formData.value.content,
    author: formData.value.author,
    category: formData.value.category,
    tags: formData.value.tags.split(','),
  })

  hasUnsavedChanges = false
  router.push('/blog')
}

// Auto-focus the title field
onMounted(() => {
  const titleInput = document.querySelector('#title-input')
  if (titleInput) {
    ;(titleInput as any).focus()
  }
})

// Track how long the user has been drafting
const draftAge = ref(0)
onMounted(() => {
  setInterval(() => {
    if (formData.value.title || formData.value.content) {
      draftAge.value++
      hasUnsavedChanges = true
    }
  }, 1000)
})
</script>

<template>
  <div>
    <h1 style="margin: 0 0 24px 0; color: #2c3e50">Create New Post</h1>

    <div style="background: white; border-radius: 12px; padding: 32px; box-shadow: 0 2px 8px rgba(0,0,0,0.08)">
      <div style="display: flex; flex-direction: column; gap: 20px">
        <div>
          <label style="display: block; margin-bottom: 6px; font-weight: 600; color: #2c3e50; font-size: 14px">
            Title
          </label>
          <input
            id="title-input"
            v-model="formData.title"
            placeholder="Enter post title..."
            style="width: 100%; padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none; box-sizing: border-box"
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 6px; font-weight: 600; color: #2c3e50; font-size: 14px">
            Author
          </label>
          <input
            id="author-input"
            v-model="formData.author"
            placeholder="Your name..."
            style="width: 100%; padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none; box-sizing: border-box"
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 6px; font-weight: 600; color: #2c3e50; font-size: 14px">
            Category
          </label>
          <select
            v-model="formData.category"
            style="width: 100%; padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; background: white; outline: none; box-sizing: border-box"
          >
            <option value="Tutorial">Tutorial</option>
            <option value="CSS">CSS</option>
            <option value="TypeScript">TypeScript</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label style="display: block; margin-bottom: 6px; font-weight: 600; color: #2c3e50; font-size: 14px">
            Tags (comma-separated)
          </label>
          <input
            v-model="formData.tags"
            placeholder="vue, javascript, tutorial"
            style="width: 100%; padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none; box-sizing: border-box"
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 6px; font-weight: 600; color: #2c3e50; font-size: 14px">
            Content
          </label>
          <textarea
            id="content-input"
            v-model="formData.content"
            placeholder="Write your post content..."
            rows="8"
            style="width: 100%; padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; outline: none; resize: vertical; box-sizing: border-box"
          ></textarea>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center">
          <span style="font-size: 12px; color: #999">
            {{ draftAge > 0 ? 'Draft started ' + draftAge + 's ago' : 'Start typing to begin your draft' }}
          </span>
          <div style="display: flex; gap: 12px">
            <router-link
              to="/blog"
              style="padding: 10px 24px; border: 1px solid #ddd; border-radius: 6px; color: #666; text-decoration: none; font-size: 14px"
            >
              Cancel
            </router-link>
            <button
              @click="submitPost"
              style="background: #42b883; color: white; border: none; padding: 10px 24px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 14px"
            >
              Publish Post
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
