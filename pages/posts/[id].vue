<template>
  <div class="container mx-auto px-4 py-8">
    <NuxtLink
      to="/posts"
      class="text-blue-500 hover:text-blue-600 mb-6 inline-block"
    >
      ← Back to Posts
    </NuxtLink>

    <div v-if="loading" class="text-center py-8">
      <p class="text-gray-600">Loading post...</p>
    </div>

    <div v-else-if="post" class="bg-white rounded-lg shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ post.title }}</h1>
      <p class="text-gray-700 mb-6 leading-relaxed">{{ post.body }}</p>
      <div class="flex flex-wrap gap-2 mb-4">
        <span
          v-for="tag in post.tags"
          :key="tag"
          class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
        >
          {{ tag }}
        </span>
      </div>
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

        <div class="flex justify-end items-center text-sm space-x-3">
          <span class="flex items-center">
           <Icon name="mdi:eye" class="mr-1" />
            {{ post.views }}
          </span>
          <span class="flex items-center">
            <Icon name="mdi:user" class="mr-1" />
            {{ post.userId }}
          </span>
        </div>

      </div>
    </div>

    <div v-else class="text-center py-8">
      <p class="text-red-600">Post not found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { storeToRefs } from "pinia";
import { usePostStore } from "../../stores/posts";
import { useRoute } from "vue-router";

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
