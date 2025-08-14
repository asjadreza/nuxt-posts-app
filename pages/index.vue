<template>
  <div class="container mx-auto px-4 py-16">
    <h1 class="text-4xl font-bold text-gray-800 text-center mb-8">Welcome to the Blog</h1>
    <p class="text-center text-gray-600 mb-8">
      Explore our collection of posts from various authors.
    </p>
    <div class="text-center">
      <NuxtLink 
        to="/posts" 
        class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-300"
      >
        View Posts
      </NuxtLink>
    </div>
  </div>
</template>
