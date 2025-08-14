<template>
  <div class="container mx-auto px-4 py-8">
    <NuxtLink to="/posts" class="text-blue-500 hover:text-blue-600 mb-6 inline-block">
      ← Back to Posts
    </NuxtLink>
    
    <div v-if="loading" class="text-center py-8">
      <p class="text-gray-600">Loading post...</p>
    </div>
    
    <div v-else-if="post" class="bg-white rounded-lg shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ post.title }}</h1>
      <p class="text-gray-700 mb-6 leading-relaxed">{{ post.body }}</p>
      <div class="text-sm text-gray-500">
        <p>User ID: {{ post.userId }}</p>
        <p>Post ID: {{ post.id }}</p>
      </div>
    </div>
    
    <div v-else class="text-center py-8">
      <p class="text-red-600">Post not found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { usePostStore } from '../../stores/posts';
import { useRoute } from 'vue-router';

const route = useRoute();
const postStore = usePostStore();
const { post, loading } = storeToRefs(postStore);

onMounted(() => {
  const postId = Number(route.params.id);
  if (!isNaN(postId)) {
    postStore.fetchPost(postId);
  }
});
</script>
