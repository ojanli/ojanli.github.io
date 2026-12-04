<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <article
    class="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
  >
    <!-- Portfolio Image -->
    <div class="aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
      <img
        :src="image"
        :alt="title"
        class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
      />
    </div>

    <!-- Card Content -->
    <div class="p-5">
      <h3 class="mb-2 text-lg font-semibold text-gray-800 dark:text-white">
        {{ title }}
      </h3>

      <p class="mb-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
        {{ description }}
      </p>

      <!-- Disabled for now -->
      <button
        type="button"
        disabled
        class="cursor-not-allowed rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white opacity-70"
      >
        Read More
      </button>
    </div>
  </article>
</template>
