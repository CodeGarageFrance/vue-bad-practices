import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BlogListView from '../views/BlogListView.vue'
import BlogDetailView from '../views/BlogDetailView.vue'
import CreatePostView from '../views/CreatePostView.vue'

// Set up the application routes
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/blog', component: BlogListView },
    { path: '/blog/create', component: CreatePostView },
    { path: '/blog/:id', component: BlogDetailView },
  ],
})

export default router
