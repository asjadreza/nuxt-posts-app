<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-white shadow-sm">
      <div class="container mx-auto px-4">
        <div class="flex justify-between h-16">
          <div class="flex">
            <NuxtLink to="/" class="flex items-center text-gray-800 hover:text-gray-600">
              Home
            </NuxtLink>
            <NuxtLink 
              to="/posts" 
              class="flex items-center ml-8 text-gray-800 hover:text-gray-600"
            >
              Posts
            </NuxtLink>
          </div>
        </div>
      </div>
    </nav>

    <NuxtPage />
  </div>
</template>
