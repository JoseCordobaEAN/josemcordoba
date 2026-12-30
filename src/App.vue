<script setup lang="ts">
import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { usePageHead } from '@/pageHead'

usePageHead()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <RouterLink
      v-if="$route.name === 'home'"
      :to="{ path: '/', hash: '#ai' }"
      class="fixed top-3 left-3 z-30 rounded-full bg-white px-6 py-3 font-medium text-ink not-focus:sr-only"
      >Skip the introduction</RouterLink
    >
    <SiteHeader />
    <main class="grow">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>
