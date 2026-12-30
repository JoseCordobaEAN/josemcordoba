<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import ExperienceList from '@/components/ExperienceList.vue'

const router = useRouter()
const title = useTemplateRef<HTMLElement>('title')

// Coming from another page of the site, continue at the title with the keyboard or screen reader.
onMounted(() => {
  if (router.options.history.state.back) title.value?.focus({ preventScroll: true })
})
</script>

<template>
  <div class="mx-auto max-w-page px-6 pt-36 pb-24 md:px-10 md:pt-48 md:pb-36">
    <h1
      ref="title"
      tabindex="-1"
      class="text-4xl font-medium tracking-[-0.03em] outline-none focus:shadow-none md:text-6xl"
    >
      Experience
    </h1>
    <p class="mt-6 max-w-2xl text-xl leading-relaxed text-muted">
      More than 20 years of building software, leading teams and teaching. The newest roles come
      first.
    </p>
    <ExperienceList class="mt-10" />
  </div>
</template>
