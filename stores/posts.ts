import { defineStore } from 'pinia';

interface Post {
  reactions?: {
    likes: number;
    dislikes: number;
  };
  id: number;
  title: string;
  body: string;
  views: number;
  tags: [],
  userId: number;
}

export const usePostStore = defineStore('posts', {
  state: () => ({
    posts: [] as Post[],
    post: null as Post | null,
    loading: false,
  }),

  actions: {
    async fetchPosts() {
      // If we already have posts and we're on the client side, try to use cache
      if (process.client && this.posts.length > 0) {
        const cacheTimestamp = localStorage.getItem('postsTimestamp');
        const now = Date.now();
        const fifteenMinutes = 15 * 60 * 1000;
        
        if (cacheTimestamp && (now - Number(cacheTimestamp)) < fifteenMinutes) {
          return;
        }
      }

      this.loading = true;
      try {
        const { apiBase } = useRuntimeConfig().public;
        const cachedPosts = process.client ? localStorage.getItem('posts') : null;
        const cacheTimestamp = process.client ? localStorage.getItem('postsTimestamp') : null;
        
        const now = Date.now();
        const fifteenMinutes = 15 * 60 * 1000;
        
        // Check if we have valid cached data
        if (cachedPosts && cacheTimestamp && (now - Number(cacheTimestamp)) < fifteenMinutes) {
          this.posts = JSON.parse(cachedPosts);
          return;
        }

        const response = await fetch(`${apiBase}/posts`);
        const data = await response.json();
        this.posts = data.posts;
        
        // Cache the posts if in browser
        if (process.client) {
          localStorage.setItem('posts', JSON.stringify(this.posts));
          localStorage.setItem('postsTimestamp', String(now));
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        this.loading = false;
      }
    },

    async fetchPost(id: number) {
      this.loading = true;
      try {
        const { apiBase } = useRuntimeConfig().public;
        const cachedPost = process.client ? localStorage.getItem(`post-${id}`) : null;
        const cacheTimestamp = localStorage.getItem(`post-${id}-timestamp`);
        
        const now = Date.now();
        const fifteenMinutes = 15 * 60 * 1000;

         // Add debug logs
        // console.log('Cache Debug Info:');
        // console.log('Cached Posts:', cachedPost);
        // console.log('Cache Timestamp:', cacheTimestamp);
        // console.log('Current Time:', now);
        // console.log('Cache Age:', cacheTimestamp ? now - Number(cacheTimestamp) : 'No cache');
        // console.log('Cache Valid For:', fifteenMinutes);
        
        // Check if we have valid cached data
        if (cachedPost && cacheTimestamp && (now - Number(cacheTimestamp)) < fifteenMinutes) {
          this.post = JSON.parse(cachedPost);
          return;
        }

        const response = await fetch(`${apiBase}/posts/${id}`);
        const data = await response.json();
        this.post = data;
        
        // Cache the post if in browser
        if (process.client) {
          localStorage.setItem(`post-${id}`, JSON.stringify(this.post));
          localStorage.setItem(`post-${id}-timestamp`, String(now));
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        this.loading = false;
      }
    }
  }
});
