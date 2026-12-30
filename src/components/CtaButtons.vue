<script setup lang="ts">
import { linkedInUrl } from '@/content/home'

const { focusable = true } = defineProps<{ focusable?: boolean }>()
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-8 gap-y-2 zoomed:gap-y-0 zoomed:text-sm">
    <a
      :href="linkedInUrl"
      :tabindex="focusable ? undefined : -1"
      class="rounded-full bg-accent px-7 py-3.5 zoomed:px-5 zoomed:py-2 font-medium text-white transition-colors hover:bg-ink"
      >Start a conversation on LinkedIn</a
    >
    <RouterLink
      :to="{ path: '/', hash: '#ai' }"
      :tabindex="focusable ? undefined : -1"
      class="py-3 font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
      >See how I work with AI</RouterLink
    >
  </div>
</template>
