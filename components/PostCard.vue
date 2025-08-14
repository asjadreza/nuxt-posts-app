<template>
  <div
    class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
  >
    <!-- <NuxtLink :to="`/posts/${post.id}`" class="block"> -->
    <h2 class="text-xl font-bold text-gray-800 mb-2">{{ post.title }}</h2>
    <p class="text-gray-600 mb-4">{{ post.body.slice(0, 100) }}...</p>
    <div class="flex justify-between items-center text-sm text-gray-500">
      <div class="flex justify-start items-center text-sm space-x-3">
        <span class="flex items-center space-x-2">
          <Icon name="mdi:thumbs-up" class="mr-1" />
          {{ post.reactions?.likes }}
        </span>
        <span class="flex items-center space-x-2">
          <Icon name="mdi:thumbs-down" class="mr-1" />
          {{ post.reactions?.dislikes }}
        </span>
      </div>
      <NuxtLink :to="`/posts/${post.id}`" class="block">
        <span>Read more →</span>
      </NuxtLink>
    </div>
    <!-- </NuxtLink> -->
  </div>
</template>

<script setup lang="ts">
interface Post {
  id: number;
  title: string;
  body: string;
  reactions?: {
    likes: number;
    dislikes: number;
  };
  tags?: string[];
  userId: number;
}

defineProps<{
  post: Post;
}>();
</script>
