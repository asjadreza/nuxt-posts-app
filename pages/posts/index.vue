<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-8">Posts</h1>
    <div v-if="pending" class="text-center py-8">
      <p class="text-gray-600">Loading posts...</p>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <PostCard
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const { pending, data: posts } = await useAsyncData(
  'posts',
  async () => {
    const postStore = usePostStore()
    await postStore.fetchPosts()
    return postStore.posts
  },
  {
    watch: [() => useRoute().fullPath]
  }
);

// console.log('Initial posts data:', posts.value)
</script>
