<script setup lang="ts">
import OutAtFirst from '@/components/OutAtFirst.vue'
</script>

<template>
  <div
    class="mx-auto grid max-w-page items-center gap-12 px-6 pt-36 pb-24 md:px-10 md:pt-48 md:pb-36 lg:grid-cols-2"
  >
    <div>
      <h1 class="text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
        This page does not exist
      </h1>
      <p class="mt-6 max-w-lg text-lg leading-relaxed">
        Runner 404 did not make it to first base. The address may have a typing mistake, or the page
        may have moved.
      </p>
      <RouterLink
        to="/"
        class="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-lg font-medium text-white transition-colors hover:bg-ink"
        >Go to the home page</RouterLink
      >
    </div>
    <OutAtFirst />
  </div>
</template>
