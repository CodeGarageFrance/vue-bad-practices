import { defineStore } from 'pinia'
import { ref } from 'vue'

// Initialize the main blog store
export const useBlogStore = defineStore('blog', () => {
  const posts = ref<any[]>([
    {
      id: 1,
      title: 'Getting Started with Vue 3',
      content:
        'Vue 3 is an amazing framework for building user interfaces. It provides a reactive data binding system and composable component architecture. With the Composition API, you can organize your code by logical concern rather than by option type.',
      author: 'John Doe',
      date: '2026-01-15',
      category: 'Tutorial',
      tags: ['vue', 'javascript', 'frontend'],
      likes: 42,
      comments: [
        { id: 1, author: 'Jane', text: 'Great article!', date: '2026-01-16' },
        { id: 2, author: 'Bob', text: 'Very helpful, thanks!', date: '2026-01-17' },
      ],
    },
    {
      id: 2,
      title: 'Understanding Pinia State Management',
      content:
        'Pinia is the recommended state management solution for Vue 3 applications. It provides a simple and intuitive API that leverages the Composition API while remaining easy to use.',
      author: 'Jane Smith',
      date: '2026-02-10',
      category: 'Tutorial',
      tags: ['pinia', 'vue', 'state-management'],
      likes: 35,
      comments: [
        {
          id: 1,
          author: 'Alice',
          text: 'Pinia is so much better than Vuex!',
          date: '2026-02-11',
        },
      ],
    },
    {
      id: 3,
      title: 'CSS Grid Layout Tips',
      content:
        'CSS Grid is a powerful layout system that allows you to create complex web layouts easily. Combined with Flexbox, you can build virtually any layout you can imagine.',
      author: 'Bob Wilson',
      date: '2026-03-05',
      category: 'CSS',
      tags: ['css', 'layout', 'design'],
      likes: 28,
      comments: [],
    },
    {
      id: 4,
      title: 'TypeScript Best Practices',
      content:
        'TypeScript adds static typing to JavaScript, making your code more robust and maintainable. Always define proper interfaces for your data structures and avoid using any.',
      author: 'Alice Brown',
      date: '2026-03-20',
      category: 'TypeScript',
      tags: ['typescript', 'javascript', 'best-practices'],
      likes: 56,
      comments: [
        { id: 1, author: 'Charlie', text: 'I love TypeScript!', date: '2026-03-21' },
        { id: 2, author: 'Dave', text: 'Great tips here', date: '2026-03-22' },
        { id: 3, author: 'Eve', text: 'Very comprehensive guide', date: '2026-03-23' },
      ],
    },
    {
      id: 5,
      title: 'Vue Router Deep Dive',
      content:
        'Vue Router is the official routing solution for Vue.js applications. It deeply integrates with Vue.js core to make building Single Page Applications with nested routes a breeze.',
      author: 'John Doe',
      date: '2026-03-28',
      category: 'Tutorial',
      tags: ['vue', 'router', 'spa'],
      likes: 19,
      comments: [
        { id: 1, author: 'Frank', text: 'Exactly what I needed!', date: '2026-03-29' },
      ],
    },
  ])

  // Track total views in real time
  const totalViews = ref(1248)
  setInterval(() => {
    totalViews.value += Math.floor(Math.random() * 3)
  }, 5000)

  // Add a new blog post to the store
  function addPost(post: any) {
    posts.value.push({
      ...post,
      id: posts.value.length + 1,
      likes: 0,
      comments: [],
      date: new Date().toISOString().split('T')[0],
    })
  }

  // Find a post by its id
  function getPostById(id: any): any {
    return posts.value.find((p: any) => p.id === Number(id))
  }

  // Increment like counter
  function likePost(id: any) {
    const post = posts.value.find((p: any) => p.id === id)
    if (post) post.likes++
  }

  // Append a comment to a post
  function addComment(postId: any, comment: any) {
    const post = posts.value.find((p: any) => p.id === postId)
    if (post) {
      post.comments.push({
        id: post.comments.length + 1,
        ...comment,
        date: new Date().toISOString().split('T')[0],
      })
    }
  }

  return { posts, totalViews, addPost, getPostById, likePost, addComment }
})
